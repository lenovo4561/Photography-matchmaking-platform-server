"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  const Withdrawal = app.model.define(
    "Withdrawal",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false },
      // 提现金额
      amount: { type: DECIMAL(10, 2), allowNull: false },
      // 提现方式 alipay/wechat/bank
      channel: { type: STRING(20), defaultValue: "alipay" },
      // 收款账号
      account: { type: STRING(100), defaultValue: "" },
      // 收款姓名
      accountName: { type: STRING(30), defaultValue: "" },
      // 状态 pending/approved/rejected/paid
      status: { type: STRING(20), defaultValue: "pending" },
      // 备注
      remark: { type: STRING(300), defaultValue: "" },
      // 拒绝原因
      rejectReason: { type: STRING(300), defaultValue: "" },
      processedAt: { type: DATE, allowNull: true },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "withdrawals",
    },
  );

  return Withdrawal;
};
