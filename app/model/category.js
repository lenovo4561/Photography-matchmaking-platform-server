"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TINYINT, DATE, NOW } = app.Sequelize;

  const Category = app.model.define(
    "Category",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      // 分类标识key（如 portrait、wedding）
      key: { type: STRING(50), allowNull: false, unique: true },
      // 分类标签名
      label: { type: STRING(50), allowNull: false },
      // 图片地址（远程URL）
      image: { type: STRING(500), defaultValue: "" },
      // 排序（越小越靠前）
      sort: { type: INTEGER, defaultValue: 0 },
      // 状态 1启用 0禁用
      status: { type: TINYINT, defaultValue: 1 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "categories",
    },
  );

  return Category;
};
