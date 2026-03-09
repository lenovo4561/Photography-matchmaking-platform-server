"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DATE, NOW } = app.Sequelize;

  const Banner = app.model.define(
    "Banner",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      // 图片地址（远程URL或本地路径）
      image: { type: STRING(500), allowNull: false },
      // 标题文字
      title: { type: STRING(100), defaultValue: "" },
      // 跳转链接（可选）
      link: { type: STRING(500), defaultValue: "" },
      // 排序（越小越靠前）
      sort: { type: INTEGER, defaultValue: 0 },
      // 状态 1启用 0禁用
      status: { type: TINYINT, defaultValue: 1 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "banners",
    },
  );

  return Banner;
};
