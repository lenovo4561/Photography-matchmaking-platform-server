"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW, FLOAT } =
    app.Sequelize;

  const Photographer = app.model.define(
    "Photographer",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false, unique: true },
      // 真实姓名
      realname: { type: STRING(20), defaultValue: "" },
      // 简介
      bio: { type: TEXT, defaultValue: "" },
      // 服务城市
      serviceCity: { type: STRING(200), defaultValue: "" },
      // 擅长风格标签，逗号分隔
      styleTags: { type: STRING(300), defaultValue: "" },
      // 主页封面
      coverImage: { type: STRING(300), defaultValue: "" },
      // 认证状态 0未申请 1审核中 2已认证 3拒绝
      certStatus: { type: TINYINT, defaultValue: 0 },
      // 拒绝原因
      certRejectReason: { type: STRING(500), defaultValue: "" },
      // 等级 1普通 2优质 3金牌 4签约
      level: { type: TINYINT, defaultValue: 1 },
      // 成交量
      orderCount: { type: INTEGER, defaultValue: 0 },
      // 好评率 0-100
      goodRate: { type: FLOAT, defaultValue: 100 },
      // 平均评分
      avgScore: { type: FLOAT, defaultValue: 5 },
      // 评价数量
      reviewCount: { type: INTEGER, defaultValue: 0 },
      // 作品数量
      portfolioCount: { type: INTEGER, defaultValue: 0 },
      // 是否可上门
      canVisit: { type: TINYINT, defaultValue: 0 },
      // 是否接急单
      canUrgent: { type: TINYINT, defaultValue: 1 },
      // 资质证书URL（JSON数组字符串）
      certFiles: { type: TEXT, defaultValue: "[]" },
      // 平台状态 1显示 0隐藏
      status: { type: TINYINT, defaultValue: 1 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "photographers",
    },
  );

  return Photographer;
};
