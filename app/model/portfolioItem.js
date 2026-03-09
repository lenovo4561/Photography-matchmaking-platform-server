"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  const PortfolioItem = app.model.define(
    "PortfolioItem",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      portfolioId: { type: INTEGER, allowNull: false },
      photographerId: { type: INTEGER, allowNull: false },
      // 文件类型 image/video
      fileType: { type: STRING(10), defaultValue: "image" },
      // 原始文件URL
      originalUrl: { type: STRING(500), defaultValue: "" },
      // 水印预览URL
      thumbUrl: { type: STRING(500), defaultValue: "" },
      // 文件大小（字节）
      fileSize: { type: INTEGER, defaultValue: 0 },
      // 宽度
      width: { type: INTEGER, defaultValue: 0 },
      // 高度
      height: { type: INTEGER, defaultValue: 0 },
      // 排序
      sortOrder: { type: INTEGER, defaultValue: 0 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "portfolio_items",
    },
  );

  return PortfolioItem;
};
