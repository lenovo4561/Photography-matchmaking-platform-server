/* eslint valid-jsdoc: "off" */
"use strict";

const path = require("path");
const os = require("os");

/**
 * @param {Egg.EggAppInfo} appInfo app info
 */
module.exports = (appInfo) => {
  const config = (exports = {});

  config.keys = appInfo.name + "_photo_match_2026";

  config.middleware = ["errorHandler", "jwtAuth"];

  // 安全配置，关闭csrf便于API调用
  config.security = {
    csrf: { enable: false },
  };

  // cors跨域
  config.cors = {
    origin: "*",
    allowMethods: "GET,HEAD,PUT,POST,DELETE,PATCH,OPTIONS",
    allowHeaders: "Content-Type,Authorization,Accept,X-Requested-With",
    exposeHeaders: "Content-Length,Content-Range",
    credentials: false,
  };

  // JWT配置
  config.jwt = {
    secret: "photo_match_jwt_secret_2026",
    enable: false, // 禁用egg-jwt内置middleware
    passthrough: true, // 防止koa-jwt2拦截请求
  };

  // Sequelize MySQL配置
  config.sequelize = {
    dialect: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "13249709366",
    database: "photo-match-platform",
    timezone: "+08:00",
    charset: "utf8mb4",
    define: {
      underscored: false,
      freezeTableName: false,
      timestamps: true,
    },
    dialectOptions: {
      dateStrings: true,
      typeCast: true,
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
      afterCreate(conn, done) {
        conn.query("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci", (err) =>
          done(err, conn),
        );
      },
    },
  };

  // 文件上传配置
  config.multipart = {
    mode: "file",
    tmpdir: path.join(os.tmpdir(), "egg-multipart-tmp"),
    cleanSchedule: { cron: "0 30 4 * * *" },
    fileSize: "50mb",
    whitelist: [
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".webp",
      ".bmp",
      ".mp4",
      ".mov",
      ".avi",
      ".mkv",
    ],
  };

  // 静态文件目录
  config.static = {
    prefix: "/public/",
    dir: path.join(appInfo.baseDir, "app/public"),
  };

  // Socket.IO
  config.io = {
    init: {
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
        credentials: false,
      },
    },
    namespace: {
      "/": {
        connectionMiddleware: ["connection"],
        packetMiddleware: [],
      },
    },
  };

  config.logger = {
    level: "INFO",
    consoleLevel: "INFO",
  };

  const userConfig = {};

  return {
    ...config,
    ...userConfig,
  };
};
