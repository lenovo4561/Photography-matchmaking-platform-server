"use strict";

/**
 * 全局错误处理中间件
 */
module.exports = () => {
  return async function errorHandler(ctx, next) {
    try {
      await next();
    } catch (err) {
      ctx.app.emit("error", err, ctx);
      const status = err.status || 500;
      const message = err.message || "服务器内部错误";
      ctx.status = status;
      ctx.body = {
        code: status,
        success: false,
        message,
        data: null,
      };
    }
  };
};
