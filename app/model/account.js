"use strict";

module.exports = (app) => {
  const { INTEGER, DECIMAL, DATE, NOW } = app.Sequelize;

  const Account = app.model.define(
    "Account",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: INTEGER, allowNull: false, unique: true },
      // 可用余额
      balance: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 冻结金额
      frozenBalance: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 累计收入
      totalIncome: { type: DECIMAL(12, 2), defaultValue: 0 },
      // 累计提现
      totalWithdraw: { type: DECIMAL(12, 2), defaultValue: 0 },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "accounts",
    },
  );

  return Account;
};
