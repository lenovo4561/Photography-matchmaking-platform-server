"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DATE, NOW } = app.Sequelize;

  const Notification = app.model.define(
    "Notification",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false },
      // 类型: order/review/system/commission/audit
      notifyType: { type: STRING(30), defaultValue: "system" },
      // 标题
      title: { type: STRING(100), defaultValue: "" },
      // 内容
      content: { type: TEXT, defaultValue: "" },
      // 关联ID
      relatedId: { type: INTEGER, defaultValue: 0 },
      // 是否已读
      isRead: { type: TINYINT, defaultValue: 0 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "notifications",
    },
  );

  return Notification;
};
