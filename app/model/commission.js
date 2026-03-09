"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  const Commission = app.model.define(
    "Commission",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      distributorId: { type: INTEGER, allowNull: false },
      userId: { type: INTEGER, allowNull: false },
      orderId: { type: INTEGER, allowNull: false },
      // 佣金类型 l1/l2/city_partner
      commissionType: { type: STRING(20), defaultValue: "l1" },
      // 订单金额
      orderAmount: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 佣金比例 0-1
      rate: { type: DECIMAL(6, 4), defaultValue: 0.05 },
      // 佣金金额
      amount: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 状态 pending/settled/frozen/cancelled
      status: { type: STRING(20), defaultValue: "pending" },
      settledAt: { type: DATE, allowNull: true },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "commissions",
    },
  );

  return Commission;
};
