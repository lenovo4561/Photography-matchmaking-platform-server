"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TINYINT, DATE, NOW, DATEONLY } = app.Sequelize;

  const Schedule = app.model.define(
    "Schedule",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      photographerId: { type: INTEGER, allowNull: false },
      // 日期 YYYY-MM-DD
      date: { type: DATEONLY, allowNull: false },
      // 状态: available/booked/rest
      status: { type: STRING(20), defaultValue: "available" },
      // 备注
      note: { type: STRING(200), defaultValue: "" },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "schedules",
      indexes: [{ unique: true, fields: ["photographerId", "date"] }],
    },
  );

  return Schedule;
};
