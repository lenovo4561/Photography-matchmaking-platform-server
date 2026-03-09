"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  const Service = app.model.define(
    "Service",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      photographerId: { type: INTEGER, allowNull: false },
      userId: { type: INTEGER, allowNull: false },
      // 套餐名称
      title: { type: STRING(100), allowNull: false },
      // 套餐描述
      description: { type: TEXT, defaultValue: "" },
      // 拍摄类型
      category: { type: STRING(30), defaultValue: "portrait" },
      // 计价方式: fixed/hourly/per_shot/daily
      priceType: { type: STRING(20), defaultValue: "fixed" },
      // 价格
      price: { type: DECIMAL(10, 2), allowNull: false },
      // 服务内容（JSON数组）
      includes: { type: TEXT, defaultValue: "[]" },
      // 附加服务（JSON）
      addons: { type: TEXT, defaultValue: "[]" },
      // 封面图
      coverImage: { type: STRING(300), defaultValue: "" },
      // 最少拍摄时长(小时)
      minDuration: { type: DECIMAL(4, 1), defaultValue: 1 },
      // 是否包含化妆
      includeMakeup: { type: TINYINT, defaultValue: 0 },
      // 是否包含场地
      includeVenue: { type: TINYINT, defaultValue: 0 },
      // 精修数量
      retouchCount: { type: INTEGER, defaultValue: 0 },
      // 原图数量
      rawCount: { type: INTEGER, defaultValue: 0 },
      // 销量
      saleCount: { type: INTEGER, defaultValue: 0 },
      // 状态 1上架 0下架
      status: { type: TINYINT, defaultValue: 1 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "services",
    },
  );

  return Service;
};
