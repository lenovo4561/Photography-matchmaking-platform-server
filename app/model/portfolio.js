"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  const Portfolio = app.model.define(
    "Portfolio",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      photographerId: { type: INTEGER, allowNull: false },
      userId: { type: INTEGER, allowNull: false },
      // 作品集标题
      title: { type: STRING(100), defaultValue: "" },
      // 封面图
      coverImage: { type: STRING(300), defaultValue: "" },
      // 描述
      description: { type: TEXT, defaultValue: "" },
      // 拍摄类型：portrait/landscape/commercial/event/wedding
      category: { type: STRING(30), defaultValue: "portrait" },
      // 访问权限: public/paid/private
      accessType: { type: STRING(20), defaultValue: "public" },
      // 付费金额（accessType=paid时）
      price: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 水印配置（JSON）
      watermarkConfig: { type: TEXT, defaultValue: "{}" },
      // 审核状态 0待审核 1通过 2拒绝
      auditStatus: { type: TINYINT, defaultValue: 0 },
      auditReason: { type: STRING(300), defaultValue: "" },
      // 图片数量
      itemCount: { type: INTEGER, defaultValue: 0 },
      // 收藏数
      likeCount: { type: INTEGER, defaultValue: 0 },
      // 查看数
      viewCount: { type: INTEGER, defaultValue: 0 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "portfolios",
    },
  );

  return Portfolio;
};
