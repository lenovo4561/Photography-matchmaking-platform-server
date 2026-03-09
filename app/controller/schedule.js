"use strict";

const { Controller } = require("egg");

class ScheduleController extends Controller {
  // 批量设置档期
  async batchSet() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const photographer = await ctx.model.Photographer.findOne({
      where: { userId },
    });
    if (!photographer) ctx.throw(403, "请先完成摄影师认证");

    const { schedules } = ctx.request.body; // [{date, status, note}]
    const results = [];
    for (const s of schedules) {
      const [item] = await ctx.model.Schedule.upsert({
        photographerId: photographer.id,
        date: s.date,
        status: s.status || "available",
        note: s.note || "",
      });
      results.push(item);
    }
    ctx.body = { code: 200, success: true, message: "设置成功", data: results };
  }

  // 获取摄影师档期
  async get() {
    const { ctx } = this;
    const { photographerId } = ctx.params;
    const { year, month } = ctx.query;

    const where = { photographerId };
    if (year && month) {
      const start = `${year}-${String(month).padStart(2, "0")}-01`;
      const end = `${year}-${String(month).padStart(2, "0")}-31`;
      const { Op } = ctx.app.Sequelize;
      where.date = { [Op.between]: [start, end] };
    }

    const schedules = await ctx.model.Schedule.findAll({
      where,
      order: [["date", "ASC"]],
    });
    ctx.body = { code: 200, success: true, message: "ok", data: schedules };
  }

  // 修改单个档期
  async update() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const photographer = await ctx.model.Photographer.findOne({
      where: { userId },
    });
    if (!photographer) ctx.throw(403, "未找到摄影师信息");

    const schedule = await ctx.model.Schedule.findOne({
      where: { id, photographerId: photographer.id },
    });
    if (!schedule) ctx.throw(404, "档期不存在");
    await schedule.update(ctx.request.body);
    ctx.body = {
      code: 200,
      success: true,
      message: "更新成功",
      data: schedule,
    };
  }
}

module.exports = ScheduleController;
