"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, FLOAT, DATE, NOW } = app.Sequelize;

  const Review = app.model.define(
    "Review",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      orderId: { type: INTEGER, allowNull: false, unique: true },
      buyerId: { type: INTEGER, allowNull: false },
      photographerId: { type: INTEGER, allowNull: false },
      // 作品质量评分
      qualityScore: { type: FLOAT, defaultValue: 5 },
      // 服务态度评分
      serviceScore: { type: FLOAT, defaultValue: 5 },
      // 准时度评分
      timeScore: { type: FLOAT, defaultValue: 5 },
      // 综合评分
      totalScore: { type: FLOAT, defaultValue: 5 },
      // 评价内容
      content: { type: TEXT, defaultValue: "" },
      // 晒单图（JSON数组）
      images: { type: TEXT, defaultValue: "[]" },
      // 是否匿名
      isAnonymous: { type: TINYINT, defaultValue: 0 },
      // 摄影师回复
      reply: { type: TEXT, defaultValue: "" },
      replyAt: { type: DATE, allowNull: true },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "reviews",
    },
  );

  return Review;
};
