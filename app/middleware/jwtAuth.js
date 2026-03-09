"use strict";

const jwt = require("jsonwebtoken");

/**
 * JWT鉴权中间件
 * 白名单路由不校验token
 */
module.exports = (options) => {
  const WHITE_LIST = [
    { path: "/api/auth/register", method: "POST" },
    { path: "/api/auth/login", method: "POST" },
    { path: "/api/auth/loginBySms", method: "POST" },
    { path: "/api/auth/sendSms", method: "POST" },
    { path: "/api/photographer/list", method: "GET" },
    { path: "/api/photographer/nearby", method: "GET" },
    { path: "/api/portfolio/list", method: "GET" },
    { path: "/api/service/list", method: "GET" },
    { path: "/api/review", method: "GET" },
    { path: "/api/admin/login", method: "POST" },
    { path: "/api/config/banners", method: "GET" },
    { path: "/api/config/categories", method: "GET" },
  ];

  return async function jwtAuth(ctx, next) {
    const { path, method } = ctx;

    // OPTIONS预检直接放行
    if (method === "OPTIONS") {
      await next();
      return;
    }

    // 白名单直接放行
    const isWhite = WHITE_LIST.some(
      (item) =>
        path === item.path && (item.method === "ALL" || method === item.method),
    );
    // 动态白名单：GET 摄影师详情、作品详情、套餐详情
    const isPublicGet =
      method === "GET" &&
      (/^\/api\/photographer\/\d+$/.test(path) ||
        /^\/api\/portfolio\/\d+$/.test(path) ||
        /^\/api\/service\/\d+$/.test(path) ||
        /^\/api\/review\/photographer\/\d+$/.test(path));

    if (isWhite || isPublicGet) {
      await next();
      return;
    }

    const authHeader = ctx.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : authHeader.trim();

    if (!token) {
      ctx.status = 401;
      ctx.body = {
        code: 401,
        success: false,
        message: "未携带Token，请先登录",
        data: null,
      };
      return;
    }
    try {
      const secret = ctx.app.config.jwt.secret;
      const decoded = jwt.verify(token, secret);
      ctx.state.user = decoded;
    } catch (err) {
      const msg =
        err.name === "TokenExpiredError"
          ? "Token已过期，请重新登录"
          : "Token无效，请重新登录";
      ctx.status = 401;
      ctx.body = {
        code: 401,
        success: false,
        message: msg,
        data: null,
      };
      return;
    }
    await next();
  };
};
