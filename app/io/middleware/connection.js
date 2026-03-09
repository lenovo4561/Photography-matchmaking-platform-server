"use strict";

/**
 * Socket.IO 连接鉴权中间件
 * 客户端连接时携带 token，验证后将 socket 加入 user_${id} 房间
 */
module.exports = () => {
  return async (ctx, next) => {
    const { app, socket } = ctx;

    // 从握手中获取 token（支持 auth.token 或 query.token）
    const token =
      socket.handshake.auth?.token || socket.handshake.query?.token || "";

    if (!token) {
      socket.emit("error", { code: 401, message: "token缺失，请先登录" });
      socket.disconnect(true);
      return;
    }

    try {
      const decoded = app.jwt.verify(token, app.config.jwt.secret);
      // 将用户信息挂载到 socket
      socket.user = decoded;

      // 加入以用户ID命名的房间，方便服务端定向推送
      const roomName = `user_${decoded.id}`;
      socket.join(roomName);

      app.logger.info(
        `[Socket] 用户 ${decoded.id} 已连接并加入房间 ${roomName}`,
      );

      await next();
    } catch (e) {
      app.logger.warn(`[Socket] token验证失败: ${e.message}`);
      socket.emit("error", { code: 401, message: "token无效或已过期" });
      socket.disconnect(true);
    }
  };
};
