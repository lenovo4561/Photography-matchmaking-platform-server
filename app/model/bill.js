"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  // 账单流水
  const Bill = app.model.define(
    "Bill",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false },
      // 关联ID（订单ID/提现ID等）
      relatedId: { type: INTEGER, defaultValue: 0 },
      // 类型 order_income/artwork_income/commission/platform_fee/withdraw/refund
      billType: { type: STRING(30), defaultValue: "order_income" },
      // 金额（正数收入、负数支出）
      amount: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 余额快照
      balance: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 描述
      description: { type: STRING(200), defaultValue: "" },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "bills",
    },
  );

  return Bill;
};
