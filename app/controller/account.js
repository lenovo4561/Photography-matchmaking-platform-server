"use strict";

const { Controller } = require("egg");

class AccountController extends Controller {
  // 账户余额
  async balance() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    let account = await ctx.model.Account.findOne({ where: { userId } });
    if (!account) account = await ctx.model.Account.create({ userId });
    ctx.body = { code: 200, success: true, message: "ok", data: account };
  }

  // 账单明细
  async bills() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { page = 1, pageSize = 20, billType } = ctx.query;
    const where = { userId };
    if (billType) where.billType = billType;

    const { count, rows } = await ctx.model.Bill.findAndCountAll({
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

  // 申请提现
  async withdraw() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { amount, channel, account, accountName } = ctx.request.body;
    if (!amount || amount <= 0) ctx.throw(400, "提现金额无效");

    const acc = await ctx.model.Account.findOne({ where: { userId } });
    if (!acc || acc.balance < amount) ctx.throw(400, "余额不足");

    await acc.decrement("balance", { by: amount });
    await acc.increment("frozenBalance", { by: amount });

    const withdrawal = await ctx.model.Withdrawal.create({
      userId,
      amount,
      channel,
      account,
      accountName,
    });
    await ctx.model.Bill.create({
      userId,
      relatedId: withdrawal.id,
      billType: "withdraw",
      amount: -amount,
      balance: acc.balance - amount,
      description: "申请提现",
    });

    ctx.body = {
      code: 200,
      success: true,
      message: "提现申请已提交",
      data: withdrawal,
    };
  }

  // 提现记录
  async withdrawals() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { page = 1, pageSize = 20 } = ctx.query;
    const { count, rows } = await ctx.model.Withdrawal.findAndCountAll({
      where: { userId },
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
}

module.exports = AccountController;
