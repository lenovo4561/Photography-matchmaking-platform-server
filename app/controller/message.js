"use strict";

const { Controller } = require("egg");

class MessageController extends Controller {
  _sessionId(a, b) {
    return [Math.min(a, b), Math.max(a, b)].join("_");
  }

  // 会话列表
  async sessions() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { Op, fn, col, literal } = ctx.app.Sequelize;

    // 查找涉及该用户的所有会话（聚合最新消息id与未读数）
    const sessions = await ctx.model.Message.findAll({
      where: {
        [Op.or]: [{ senderId: userId }, { receiverId: userId }],
      },
      attributes: [
        "sessionId",
        [fn("MAX", col("id")), "lastMsgId"],
        [
          fn(
            "SUM",
            literal(
              `CASE WHEN receiverId = ${userId} AND isRead = 0 THEN 1 ELSE 0 END`,
            ),
          ),
          "unreadCount",
        ],
      ],
      group: ["sessionId"],
      order: [[fn("MAX", col("id")), "DESC"]],
    });

    if (!sessions.length) {
      ctx.app.logger.info("[sessions] empty, returning 200");
      ctx.body = { code: 200, success: true, message: "ok", data: [] };
      return;
    }

    // 查最新消息
    const lastMsgIds = sessions.map((s) => s.dataValues.lastMsgId);
    const lastMsgs = await ctx.model.Message.findAll({
      where: { id: lastMsgIds },
    });
    const lastMsgMap = {};
    lastMsgs.forEach((m) => {
      lastMsgMap[m.id] = m;
    });

    // 从 sessionId 中解析出对方用户 id（格式：minId_maxId）
    const otherUserIds = sessions.map((s) => {
      const parts = s.sessionId.split("_").map(Number);
      return parts[0] === userId ? parts[1] : parts[0];
    });

    const otherUsers = await ctx.model.User.findAll({
      where: { id: otherUserIds },
      attributes: ["id", "nickname", "avatar", "phone"],
    });
    const otherUserMap = {};
    otherUsers.forEach((u) => {
      otherUserMap[u.id] = u;
    });

    const result = sessions.map((s) => {
      const parts = s.sessionId.split("_").map(Number);
      const otherUserId = parts[0] === userId ? parts[1] : parts[0];
      return {
        sessionId: s.sessionId,
        otherUserId,
        otherUser: otherUserMap[otherUserId] || null,
        unreadCount: parseInt(s.dataValues.unreadCount) || 0,
        lastMessage: lastMsgMap[s.dataValues.lastMsgId] || null,
      };
    });

    ctx.body = { code: 200, success: true, message: "ok", data: result };
  }

  // 聊天记录
  async history() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { sessionId } = ctx.params;
    const { page = 1, pageSize = 50 } = ctx.query;

    // 验证用户是否在该会话中
    const ids = sessionId.split("_").map(Number);
    if (!ids.includes(userId)) ctx.throw(403, "无权访问该会话");

    const { count, rows } = await ctx.model.Message.findAndCountAll({
      where: { sessionId },
      order: [["createdAt", "ASC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });

    // 标记已读
    await ctx.model.Message.update(
      { isRead: 1 },
      { where: { sessionId, receiverId: userId, isRead: 0 } },
    );

    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  // 发送消息
  async send() {
    const { ctx } = this;
    const senderId = ctx.state.user.id;
    const { receiverId, msgType, content, mediaUrl } = ctx.request.body;
    if (!receiverId) ctx.throw(400, "接收者不能为空");

    const sessionId = this._sessionId(senderId, receiverId);
    const message = await ctx.model.Message.create({
      sessionId,
      senderId,
      receiverId,
      msgType: msgType || "text",
      content: content || "",
      mediaUrl: mediaUrl || "",
    });

    // 通过socket推送（如果接收方在线）
    const io = ctx.app.io;
    if (io) {
      io.of("/").to(`user_${receiverId}`).emit("message", message);
    }

    ctx.body = { code: 200, success: true, message: "发送成功", data: message };
  }
}

module.exports = MessageController;
