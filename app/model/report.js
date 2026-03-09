"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DATE, NOW } = app.Sequelize;

  const Report = app.model.define(
    "Report",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      reporterId: { type: INTEGER, allowNull: false },
      // 举报类型 portfolio/user
      targetType: { type: STRING(20), defaultValue: "portfolio" },
      targetId: { type: INTEGER, allowNull: false },
      // 举报原因
      reason: { type: STRING(200), defaultValue: "" },
      // 描述
      description: { type: TEXT, defaultValue: "" },
      // 证据图片（JSON）
      evidenceImages: { type: TEXT, defaultValue: "[]" },
      // 处理状态 pending/handled
      status: { type: STRING(20), defaultValue: "pending" },
      // 处理结果
      handleResult: { type: STRING(500), defaultValue: "" },
      handledAt: { type: DATE, allowNull: true },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "reports",
    },
  );

  return Report;
};
