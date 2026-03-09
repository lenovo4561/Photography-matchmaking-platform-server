"use strict";

module.exports = (app) => {
  const { INTEGER, TINYINT, DATE, NOW } = app.Sequelize;

  // 作品收藏
  const PortfolioLike = app.model.define(
    "PortfolioLike",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false },
      portfolioId: { type: INTEGER, allowNull: false },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "portfolio_likes",
      indexes: [{ unique: true, fields: ["userId", "portfolioId"] }],
    },
  );

  return PortfolioLike;
};
