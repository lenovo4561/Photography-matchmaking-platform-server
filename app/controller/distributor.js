"use strict";

const { Controller } = require("egg");

function generateCode(length = 8) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < length; i++)
    code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

class DistributorController extends Controller {
  // 成为推广员
  async join() {
    const { ctx } = this;
    const userId = ctx.state.user.id;

    const exists = await ctx.model.Distributor.findOne({ where: { userId } });
    if (exists) {
      ctx.body = {
        code: 200,
        success: true,
        message: "已是推广员",
        data: exists,
      };
      return;
    }

    let code;
    do {
      code = generateCode();
    } while (await ctx.model.Distributor.findOne({ where: { code } }));

    // 查找上级
    const user = await ctx.model.User.findByPk(userId);
    let parentId = 0;
    if (user.inviterId) {
      const parent = await ctx.model.Distributor.findOne({
        where: { userId: user.inviterId },
      });
      if (parent) parentId = parent.id;
    }

    const dist = await ctx.model.Distributor.create({ userId, code, parentId });
    ctx.body = {
      code: 200,
      success: true,
      message: "成为推广员成功",
      data: dist,
    };
  }

  // 推广员信息
  async profile() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const dist = await ctx.model.Distributor.findOne({
      where: { userId },
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "avatar"],
        },
      ],
    });
    if (!dist) ctx.throw(404, "您还不是推广员");
    ctx.body = { code: 200, success: true, message: "ok", data: dist };
  }

  // 推广数据统计
  async stats() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const dist = await ctx.model.Distributor.findOne({ where: { userId } });
    if (!dist) ctx.throw(404, "您还不是推广员");
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: {
        inviteCount: dist.inviteCount,
        totalTradeAmount: dist.totalTradeAmount,
        totalCommission: dist.totalCommission,
        pendingCommission: dist.pendingCommission,
        settledCommission: dist.settledCommission,
        frozenCommission: dist.frozenCommission,
        code: dist.code,
        level: dist.level,
      },
    };
  }

  // 佣金记录
  async commissions() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const dist = await ctx.model.Distributor.findOne({ where: { userId } });
    if (!dist) ctx.throw(404, "您还不是推广员");
    const { page = 1, pageSize = 20 } = ctx.query;
    const { count, rows } = await ctx.model.Commission.findAndCountAll({
      where: { distributorId: dist.id },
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

  // 生成推广海报/二维码信息
  async poster() {
    const { ctx, app } = this;
    const userId = ctx.state.user.id;
    const dist = await ctx.model.Distributor.findOne({ where: { userId } });
    if (!dist) ctx.throw(404, "您还不是推广员");
    const link = `https://your-app.com/register?invite=${dist.code}`;
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: {
        code: dist.code,
        link,
        posterText: `我在摄影撮合平台找到了超棒的摄影师，扫码注册享首单优惠！`,
      },
    };
  }

  // 申请佣金提现
  async withdraw() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { amount, channel, account, accountName } = ctx.request.body;
    if (!amount || amount <= 0) ctx.throw(400, "提现金额无效");

    const dist = await ctx.model.Distributor.findOne({ where: { userId } });
    if (!dist) ctx.throw(404, "您还不是推广员");
    if (dist.settledCommission < amount) ctx.throw(400, "可提现余额不足");

    await ctx.model.Withdrawal.create({
      userId,
      amount,
      channel,
      account,
      accountName,
      remark: "佣金提现",
    });
    await dist.decrement("settledCommission", { by: amount });
    await dist.increment("frozenCommission", { by: amount });

    ctx.body = {
      code: 200,
      success: true,
      message: "提现申请已提交",
      data: null,
    };
  }
}

module.exports = DistributorController;
