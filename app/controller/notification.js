"use strict";

const { Controller } = require("egg");

class NotificationController extends Controller {
  async list() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { page = 1, pageSize = 20 } = ctx.query;
    const { count, rows } = await ctx.model.Notification.findAndCountAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { total: count, list: rows },
    };
  }

  async readAll() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    await ctx.model.Notification.update(
      { isRead: 1 },
      { where: { userId, isRead: 0 } },
    );
    ctx.body = { code: 200, success: true, message: "全部已读", data: null };
  }
}

module.exports = NotificationController;
