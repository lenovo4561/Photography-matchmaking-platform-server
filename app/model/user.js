"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW } = app.Sequelize;

  const User = app.model.define(
    "User",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      // 手机号
      phone: { type: STRING(20), allowNull: false, unique: true },
      // 密码（hash）
      password: { type: STRING(100), allowNull: true },
      // 昵称
      nickname: { type: STRING(50), defaultValue: "" },
      // 头像URL
      avatar: { type: STRING(300), defaultValue: "" },
      // 性别 0未知 1男 2女
      gender: { type: TINYINT, defaultValue: 0 },
      // 当前角色 user/photographer
      currentRole: { type: STRING(20), defaultValue: "user" },
      // 实名认证状态 0未认证 1审核中 2已认证 3已拒绝
      realnameStatus: { type: TINYINT, defaultValue: 0 },
      realname: { type: STRING(20), defaultValue: "" },
      idCard: { type: STRING(20), defaultValue: "" },
      // 账号状态 1正常 2封禁
      status: { type: TINYINT, defaultValue: 1 },
      // 是否管理员
      isAdmin: { type: TINYINT, defaultValue: 0 },
      // 邀请人ID（分销）
      inviterId: { type: INTEGER, defaultValue: 0 },
      // 城市
      city: { type: STRING(50), defaultValue: "" },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "users",
    },
  );

  return User;
};
