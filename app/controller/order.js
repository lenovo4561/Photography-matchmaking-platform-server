"use strict";

const { Controller } = require("egg");

function generateOrderNo() {
  return "ORD" + Date.now() + Math.floor(Math.random() * 1000);
}

// 平台抽成比例（根据等级）
const PLATFORM_FEE_RATE = { 1: 0.15, 2: 0.1, 3: 0.08, 4: 0.05 };

class OrderController extends Controller {
  // 创建订单
  async create() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const body = ctx.request.body;

    let photographer, service, portfolio;
    let amount = 0,
      title = "";

    if (body.orderType === "artwork") {
      // 作品购买订单
      portfolio = await ctx.model.Portfolio.findByPk(body.portfolioId);
      if (!portfolio) ctx.throw(404, "作品集不存在");
      photographer = await ctx.model.Photographer.findByPk(
        portfolio.photographerId,
      );
      amount = portfolio.price;
      title = `购买作品：${portfolio.title}`;
    } else {
      // 拍摄服务订单
      service = await ctx.model.Service.findByPk(body.serviceId);
      if (!service) ctx.throw(404, "套餐不存在");
      photographer = await ctx.model.Photographer.findByPk(
        service.photographerId,
      );
      amount = body.amount || service.price;
      title = `拍摄服务：${service.title}`;
    }

    if (!photographer) ctx.throw(404, "摄影师不存在");

    // 查找推广员
    let distributorId = 0;
    let commissionAmount = 0;
    if (body.distributorCode) {
      const dist = await ctx.model.Distributor.findOne({
        where: { code: body.distributorCode },
      });
      if (dist) {
        distributorId = dist.id;
        commissionAmount = amount * 0.05;
      }
    }

    const feeRate = PLATFORM_FEE_RATE[photographer.level] || 0.15;
    const platformFee = amount * feeRate;
    const settleAmount = amount - platformFee - commissionAmount;

    const order = await ctx.model.Order.create({
      orderNo: generateOrderNo(),
      buyerId: userId,
      sellerId: photographer.userId,
      photographerId: photographer.id,
      serviceId: service ? service.id : 0,
      portfolioId: portfolio ? portfolio.id : 0,
      orderType: body.orderType || "service",
      title,
      shootDate: body.shootDate || null,
      shootLocation: body.shootLocation || "",
      peopleCount: body.peopleCount || 1,
      styleRequire: body.styleRequire || "",
      remark: body.remark || "",
      amount,
      platformFee,
      settleAmount,
      commissionAmount,
      distributorId,
      status: "pending_accept",
      paidAt: new Date(), // 简化，直接视为已付款
    });

    // 若是作品购买订单，直接完成
    if (body.orderType === "artwork") {
      await order.update({
        status: "completed",
        confirmedAt: new Date(),
        settledAt: new Date(),
      });
      await ctx.model.PortfolioUnlock.upsert({
        userId,
        portfolioId: portfolio.id,
        orderId: order.id,
        amount,
      });
      // 给摄影师结算
      await this._settleToPhotographer(
        ctx,
        photographer.userId,
        settleAmount,
        order.id,
        "artwork_income",
        `作品售卖收入：${title}`,
      );
    }

    // 更新档期
    if (body.shootDate) {
      await ctx.model.Schedule.upsert({
        photographerId: photographer.id,
        date: body.shootDate,
        status: "booked",
      });
    }

    ctx.body = { code: 200, success: true, message: "下单成功", data: order };
  }

  // 订单列表
  async list() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { role = "buyer", status, page = 1, pageSize = 20 } = ctx.query;

    const where = role === "buyer" ? { buyerId: userId } : { sellerId: userId };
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

  // 订单详情
  async detail() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const order = await ctx.model.Order.findOne({
      where: {
        id,
        [ctx.app.Sequelize.Op.or]: [{ buyerId: userId }, { sellerId: userId }],
      },
    });
    if (!order) ctx.throw(404, "订单不存在");
    ctx.body = { code: 200, success: true, message: "ok", data: order };
  }

  // 摄影师接单
  async accept() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const order = await ctx.model.Order.findOne({
      where: { id, sellerId: userId },
    });
    if (!order) ctx.throw(404, "订单不存在");
    if (order.status !== "pending_accept") ctx.throw(400, "订单状态不允许接单");
    await order.update({ status: "accepted" });
    await this._notify(
      ctx,
      order.buyerId,
      "order",
      "摄影师已接单",
      `您的订单《${order.title}》已被接受，请等待拍摄`,
      order.id,
    );
    ctx.body = { code: 200, success: true, message: "接单成功", data: order };
  }

  // 摄影师拒单
  async reject() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { reason } = ctx.request.body;
    const order = await ctx.model.Order.findOne({
      where: { id, sellerId: userId },
    });
    if (!order) ctx.throw(404, "订单不存在");
    if (order.status !== "pending_accept") ctx.throw(400, "订单状态不允许拒单");
    await order.update({
      status: "cancelled",
      cancelReason: reason || "摄影师拒绝",
    });
    await this._notify(
      ctx,
      order.buyerId,
      "order",
      "摄影师拒绝了您的订单",
      `订单《${order.title}》已被拒绝：${reason || ""}`,
      order.id,
    );
    ctx.body = { code: 200, success: true, message: "已拒单", data: order };
  }

  // 申请改期
  async reschedule() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { newDate, reason } = ctx.request.body;
    const order = await ctx.model.Order.findOne({
      where: {
        id,
        [ctx.app.Sequelize.Op.or]: [{ buyerId: userId }, { sellerId: userId }],
      },
    });
    if (!order) ctx.throw(404, "订单不存在");
    await order.update({
      shootDate: newDate,
      remark: `${order.remark || ""}\n改期备注：${reason || ""}`,
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "改期申请已提交",
      data: order,
    };
  }

  // 摄影师交付
  async deliver() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { deliveryFiles } = ctx.request.body;
    const order = await ctx.model.Order.findOne({
      where: { id, sellerId: userId },
    });
    if (!order) ctx.throw(404, "订单不存在");
    await order.update({
      status: "delivering",
      deliveryFiles: JSON.stringify(deliveryFiles || []),
    });
    await this._notify(
      ctx,
      order.buyerId,
      "order",
      "摄影师已交付作品",
      `订单《${order.title}》作品已交付，请查收`,
      order.id,
    );
    ctx.body = { code: 200, success: true, message: "交付成功", data: order };
  }

  // 需求方确认收货
  async confirm() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const order = await ctx.model.Order.findOne({
      where: { id, buyerId: userId },
    });
    if (!order) ctx.throw(404, "订单不存在");

    await order.update({
      status: "completed",
      confirmedAt: new Date(),
      settledAt: new Date(),
    });

    // 结算收入给摄影师
    await this._settleToPhotographer(
      ctx,
      order.sellerId,
      order.settleAmount,
      order.id,
      "order_income",
      `拍摄订单收入：${order.title}`,
    );

    // 结算推广佣金
    if (order.distributorId && order.commissionAmount > 0) {
      const dist = await ctx.model.Distributor.findByPk(order.distributorId);
      if (dist) {
        await ctx.model.Commission.create({
          distributorId: dist.id,
          userId: dist.userId,
          orderId: order.id,
          commissionType: "l1",
          orderAmount: order.amount,
          rate: order.commissionAmount / order.amount,
          amount: order.commissionAmount,
          status: "settled",
          settledAt: new Date(),
        });
        await dist.increment("settledCommission", {
          by: order.commissionAmount,
        });
        await dist.decrement("pendingCommission", {
          by: order.commissionAmount,
        });
      }
    }

    // 更新摄影师成交量
    await ctx.model.Photographer.increment("orderCount", {
      where: { id: order.photographerId },
    });

    ctx.body = {
      code: 200,
      success: true,
      message: "确认收货成功",
      data: order,
    };
  }

  // 取消订单
  async cancel() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { reason } = ctx.request.body;
    const order = await ctx.model.Order.findOne({
      where: {
        id,
        [ctx.app.Sequelize.Op.or]: [{ buyerId: userId }, { sellerId: userId }],
      },
    });
    if (!order) ctx.throw(404, "订单不存在");
    if (!["pending_accept", "accepted"].includes(order.status))
      ctx.throw(400, "当前订单状态不能取消");
    await order.update({ status: "cancelled", cancelReason: reason || "" });
    ctx.body = { code: 200, success: true, message: "取消成功", data: order };
  }

  // 申请退款
  async applyRefund() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { reason } = ctx.request.body;
    const order = await ctx.model.Order.findOne({
      where: { id, buyerId: userId },
    });
    if (!order) ctx.throw(404, "订单不存在");
    if (!["accepted", "shooting", "delivering"].includes(order.status))
      ctx.throw(400, "当前订单状态不能申请退款");
    await order.update({ status: "refunding", cancelReason: reason || "" });
    await this._notify(
      ctx,
      order.sellerId,
      "order",
      "用户申请退款",
      `订单《${order.title}》买家申请退款`,
      order.id,
    );
    ctx.body = {
      code: 200,
      success: true,
      message: "退款申请已提交",
      data: order,
    };
  }

  // 摄影师同意退款
  async approveRefund() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const order = await ctx.model.Order.findOne({
      where: { id, sellerId: userId },
    });
    if (!order || order.status !== "refunding")
      ctx.throw(400, "订单状态不正确");
    await order.update({ status: "refunded", settledAt: new Date() });
    ctx.body = { code: 200, success: true, message: "退款已同意", data: order };
  }

  // 平台仲裁
  async arbitrate() {
    const { ctx } = this;
    const isAdmin = ctx.state.user.isAdmin;
    if (!isAdmin) ctx.throw(403, "权限不足");
    const { id } = ctx.params;
    const { result, action } = ctx.request.body;
    const order = await ctx.model.Order.findByPk(id);
    if (!order) ctx.throw(404, "订单不存在");
    const newStatus = action === "refund" ? "refunded" : "completed";
    await order.update({ status: newStatus, arbitrateResult: result || "" });
    ctx.body = { code: 200, success: true, message: "仲裁完成", data: order };
  }

  async _settleToPhotographer(
    ctx,
    userId,
    amount,
    relatedId,
    billType,
    description,
  ) {
    const account = await ctx.model.Account.findOne({ where: { userId } });
    if (account) {
      await account.increment("balance", { by: amount });
      await account.increment("totalIncome", { by: amount });
      await ctx.model.Bill.create({
        userId,
        relatedId,
        billType,
        amount,
        balance: account.balance + amount,
        description,
      });
    }
  }

  async _notify(ctx, userId, notifyType, title, content, relatedId) {
    await ctx.model.Notification.create({
      userId,
      notifyType,
      title,
      content,
      relatedId,
    });
  }
}

module.exports = OrderController;
