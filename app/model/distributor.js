"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW, FLOAT } =
    app.Sequelize;

  const Distributor = app.model.define(
    "Distributor",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false, unique: true },
      // 推广员码
      code: { type: STRING(20), allowNull: false, unique: true },
      // 上级推广员ID
      parentId: { type: INTEGER, defaultValue: 0 },
      // 等级 1普通 2团队长 3城市合伙人
      level: { type: TINYINT, defaultValue: 1 },
      // 邀请注册人数
      inviteCount: { type: INTEGER, defaultValue: 0 },
      // 推广成交金额
      totalTradeAmount: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 累计佣金
      totalCommission: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 待结算
      pendingCommission: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 已结算
      settledCommission: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 冻结佣金
      frozenCommission: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 负责城市
      city: { type: STRING(50), defaultValue: "" },
      // 状态 1正常 0禁用
      status: { type: TINYINT, defaultValue: 1 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "distributors",
    },
  );

  return Distributor;
};
