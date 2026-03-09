"use strict";

const { Controller } = require("egg");

class ServiceController extends Controller {
  // 创建套餐
  async create() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const photographer = await ctx.model.Photographer.findOne({
      where: { userId },
    });
    if (!photographer) ctx.throw(403, "请先完成摄影师认证");

    const body = ctx.request.body;
    const service = await ctx.model.Service.create({
      photographerId: photographer.id,
      userId,
      title: body.title,
      description: body.description,
      category: body.category || "portrait",
      priceType: body.priceType || "fixed",
      price: body.price,
      includes: JSON.stringify(body.includes || []),
      addons: JSON.stringify(body.addons || []),
      coverImage: body.coverImage || "",
      minDuration: body.minDuration || 1,
      includeMakeup: body.includeMakeup || 0,
      includeVenue: body.includeVenue || 0,
      retouchCount: body.retouchCount || 0,
      rawCount: body.rawCount || 0,
    });
    ctx.body = { code: 200, success: true, message: "创建成功", data: service };
  }

  // 修改套餐
  async update() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const service = await ctx.model.Service.findOne({ where: { id, userId } });
    if (!service) ctx.throw(404, "套餐不存在");
    const body = ctx.request.body;
    await service.update({
      title: body.title,
      description: body.description,
      priceType: body.priceType,
      price: body.price,
      includes: JSON.stringify(body.includes || []),
      addons: JSON.stringify(body.addons || []),
      coverImage: body.coverImage,
      minDuration: body.minDuration,
      includeMakeup: body.includeMakeup,
      includeVenue: body.includeVenue,
      retouchCount: body.retouchCount,
      rawCount: body.rawCount,
      status: body.status !== undefined ? body.status : 1,
    });
    ctx.body = { code: 200, success: true, message: "更新成功", data: service };
  }

  // 删除套餐
  async delete() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const service = await ctx.model.Service.findOne({ where: { id, userId } });
    if (!service) ctx.throw(404, "套餐不存在");
    await service.update({ status: 0 });
    ctx.body = { code: 200, success: true, message: "已下架", data: null };
  }

  // 套餐列表
  async list() {
    const { ctx } = this;
    const {
      photographerId,
      category,
      page = 1,
      pageSize = 20,
      priceMin,
      priceMax,
    } = ctx.query;
    const { Op } = ctx.app.Sequelize;
    const where = { status: 1 };
    if (photographerId) where.photographerId = photographerId;
    if (category) where.category = category;
    if (priceMin || priceMax) {
      where.price = {};
      if (priceMin) where.price[Op.gte] = parseFloat(priceMin);
      if (priceMax) where.price[Op.lte] = parseFloat(priceMax);
    }

    const { count, rows } = await ctx.model.Service.findAndCountAll({
      where,
      order: [["saleCount", "DESC"]],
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

  // 套餐详情
  async detail() {
    const { ctx } = this;
    const { id } = ctx.params;
    const service = await ctx.model.Service.findByPk(id, {
      include: [
        {
          model: ctx.model.Photographer,
          as: "photographer",
          include: [
            {
              model: ctx.model.User,
              as: "user",
              attributes: ["id", "nickname", "avatar"],
            },
          ],
        },
      ],
    });
    if (!service) ctx.throw(404, "套餐不存在");
    ctx.body = { code: 200, success: true, message: "ok", data: service };
  }
}

module.exports = ServiceController;
