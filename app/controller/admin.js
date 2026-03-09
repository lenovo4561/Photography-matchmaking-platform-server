"use strict";

const { Controller } = require("egg");
const bcrypt = require("bcryptjs");

class AdminController extends Controller {
  _checkAdmin(ctx) {
    if (!ctx.state.user || !ctx.state.user.isAdmin)
      ctx.throw(403, "需要管理员权限");
  }

  // 管理员登录
  async login() {
    const { ctx, app } = this;
    const { phone, password } = ctx.request.body;
    const user = await ctx.model.User.findOne({ where: { phone, isAdmin: 1 } });
    if (!user) ctx.throw(400, "管理员账号不存在");
    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) ctx.throw(400, "密码错误");
    const token = app.jwt.sign(
      { id: user.id, phone: user.phone, isAdmin: 1 },
      app.config.jwt.secret,
      { expiresIn: app.config.jwt.expiresIn },
    );
    ctx.body = {
      code: 200,
      success: true,
      message: "登录成功",
      data: { token },
    };
  }

  // 平台数据统计
  async dashboard() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const userCount = await ctx.model.User.count();
    const photographerCount = await ctx.model.Photographer.count({
      where: { certStatus: 2 },
    });
    const orderCount = await ctx.model.Order.count();
    const completedOrderCount = await ctx.model.Order.count({
      where: { status: "completed" },
    });
    const { fn, col } = ctx.app.Sequelize;
    const totalAmountResult = await ctx.model.Order.findOne({
      attributes: [[fn("SUM", col("amount")), "total"]],
      where: { status: "completed" },
    });
    const totalAmount = totalAmountResult.dataValues.total || 0;

    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: {
        userCount,
        photographerCount,
        orderCount,
        completedOrderCount,
        totalAmount,
      },
    };
  }

  // 用户列表
  async users() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20, keyword, status } = ctx.query;
    const { Op } = ctx.app.Sequelize;
    const where = {};
    if (keyword)
      where[Op.or] = [
        { phone: { [Op.like]: `%${keyword}%` } },
        { nickname: { [Op.like]: `%${keyword}%` } },
      ];
    if (status !== undefined) where.status = status;

    const { count, rows } = await ctx.model.User.findAndCountAll({
      where,
      attributes: { exclude: ["password", "idCard"] },
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 封号/解封
  async banUser() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    const { status } = ctx.request.body;
    await ctx.model.User.update({ status }, { where: { id } });
    ctx.body = {
      code: 200,
      success: true,
      message: status === 1 ? "已解封" : "已封号",
      data: null,
    };
  }

  // 摄影师认证审核列表
  async photographers() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20, certStatus } = ctx.query;
    const where = {};
    if (certStatus !== undefined) where.certStatus = certStatus;

    const { count, rows } = await ctx.model.Photographer.findAndCountAll({
      where,
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "avatar", "phone"],
        },
      ],
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 审核通过摄影师
  async approvePhotographer() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    await ctx.model.Photographer.update({ certStatus: 2 }, { where: { id } });
    const photo = await ctx.model.Photographer.findByPk(id);
    await ctx.model.Notification.create({
      userId: photo.userId,
      notifyType: "audit",
      title: "摄影师认证通过",
      content: "恭喜您，摄影师认证已审核通过！",
      relatedId: id,
    });
    ctx.body = { code: 200, success: true, message: "审核通过", data: null };
  }

  // 拒绝摄影师认证
  async rejectPhotographer() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    const { reason } = ctx.request.body;
    await ctx.model.Photographer.update(
      { certStatus: 3, certRejectReason: reason || "" },
      { where: { id } },
    );
    const photo = await ctx.model.Photographer.findByPk(id);
    await ctx.model.Notification.create({
      userId: photo.userId,
      notifyType: "audit",
      title: "摄影师认证未通过",
      content: `认证被拒绝：${reason || ""}`,
      relatedId: id,
    });
    ctx.body = { code: 200, success: true, message: "已拒绝", data: null };
  }

  // 作品审核列表
  async portfolios() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20, auditStatus } = ctx.query;
    const where = {};
    if (auditStatus !== undefined) where.auditStatus = auditStatus;

    const { count, rows } = await ctx.model.Portfolio.findAndCountAll({
      where,
      include: [
        { model: ctx.model.User, as: "user", attributes: ["id", "nickname"] },
      ],
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 作品审核通过
  async approvePortfolio() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    await ctx.model.Portfolio.update({ auditStatus: 1 }, { where: { id } });
    ctx.body = { code: 200, success: true, message: "审核通过", data: null };
  }

  // 作品下架
  async rejectPortfolio() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    const { reason } = ctx.request.body;
    await ctx.model.Portfolio.update(
      { auditStatus: 2, auditReason: reason || "" },
      { where: { id } },
    );
    ctx.body = { code: 200, success: true, message: "已下架", data: null };
  }

  // 全量订单列表
  async orders() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20, status } = ctx.query;
    const where = {};
    if (status) where.status = status;
    const { count, rows } = await ctx.model.Order.findAndCountAll({
      where,
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 提现审核列表
  async withdrawals() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20, status } = ctx.query;
    const where = {};
    if (status) where.status = status;
    const { count, rows } = await ctx.model.Withdrawal.findAndCountAll({
      where,
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 批准提现
  async approveWithdrawal() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    const w = await ctx.model.Withdrawal.findByPk(id);
    if (!w || w.status !== "pending") ctx.throw(400, "提现记录不存在或已处理");
    await w.update({ status: "paid", processedAt: new Date() });

    // 解冻余额
    const acc = await ctx.model.Account.findOne({
      where: { userId: w.userId },
    });
    if (acc) {
      await acc.decrement("frozenBalance", { by: w.amount });
      await acc.increment("totalWithdraw", { by: w.amount });
    }

    await ctx.model.Notification.create({
      userId: w.userId,
      notifyType: "system",
      title: "提现成功",
      content: `您申请的${w.amount}元已到账`,
      relatedId: w.id,
    });
    ctx.body = { code: 200, success: true, message: "已批准", data: null };
  }

  // 拒绝提现
  async rejectWithdrawal() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    const { reason } = ctx.request.body;
    const w = await ctx.model.Withdrawal.findByPk(id);
    if (!w || w.status !== "pending") ctx.throw(400, "提现记录不存在或已处理");
    await w.update({
      status: "rejected",
      rejectReason: reason || "",
      processedAt: new Date(),
    });

    // 退回余额
    const acc = await ctx.model.Account.findOne({
      where: { userId: w.userId },
    });
    if (acc) {
      await acc.decrement("frozenBalance", { by: w.amount });
      await acc.increment("balance", { by: w.amount });
    }

    ctx.body = { code: 200, success: true, message: "已拒绝", data: null };
  }

  // 举报列表
  async reports() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20, status } = ctx.query;
    const where = {};
    if (status) where.status = status;
    const { count, rows } = await ctx.model.Report.findAndCountAll({
      where,
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 处理举报
  async handleReport() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { id } = ctx.params;
    const { handleResult, takedown } = ctx.request.body;
    const report = await ctx.model.Report.findByPk(id);
    if (!report) ctx.throw(404, "举报不存在");
    await report.update({
      status: "handled",
      handleResult: handleResult || "",
      handledAt: new Date(),
    });
    if (takedown && report.targetType === "portfolio") {
      await ctx.model.Portfolio.update(
        { auditStatus: 2, auditReason: "侵权举报处理" },
        { where: { id: report.targetId } },
      );
    }
    ctx.body = { code: 200, success: true, message: "处理完成", data: null };
  }

  // 推广员列表
  async distributors() {
    const { ctx } = this;
    this._checkAdmin(ctx);
    const { page = 1, pageSize = 20 } = ctx.query;
    const { count, rows } = await ctx.model.Distributor.findAndCountAll({
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "phone"],
        },
      ],
      order: [["totalCommission", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }
}

module.exports = AdminController;
