"use strict";

module.exports = (app) => {
  const { INTEGER, DECIMAL, STRING, DATE, NOW } = app.Sequelize;

  // 作品付费解锁记录
  const PortfolioUnlock = app.model.define(
    "PortfolioUnlock",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false },
      portfolioId: { type: INTEGER, allowNull: false },
      orderId: { type: INTEGER, defaultValue: 0 },
      amount: { type: DECIMAL(10, 2), defaultValue: 0 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "portfolio_unlocks",
      indexes: [{ unique: true, fields: ["userId", "portfolioId"] }],
    },
  );

  return PortfolioUnlock;
};
