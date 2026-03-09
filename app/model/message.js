"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DATE, NOW } = app.Sequelize;

  const Message = app.model.define(
    "Message",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      // 会话ID（两端用户ID组合，小ID在前）
      sessionId: { type: STRING(50), allowNull: false },
      // 发送者
      senderId: { type: INTEGER, allowNull: false },
      // 接收者
      receiverId: { type: INTEGER, allowNull: false },
      // 消息类型 text/image/voice/system
      msgType: { type: STRING(20), defaultValue: "text" },
      // 内容
      content: { type: TEXT, defaultValue: "" },
      // 图片/语音URL
      mediaUrl: { type: STRING(500), defaultValue: "" },
      // 是否已读
      isRead: { type: TINYINT, defaultValue: 0 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "messages",
    },
  );

  return Message;
};
