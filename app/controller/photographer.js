"use strict";

const { Controller } = require("egg");

class PhotographerController extends Controller {
  // 申请成为摄影师
  async apply() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { bio, serviceCity, styleTags, certFiles } = ctx.request.body;

    const exists = await ctx.model.Photographer.findOne({ where: { userId } });
    if (exists) {
      // 已存在则更新
      await exists.update({
        bio,
        serviceCity,
        styleTags,
        certFiles: JSON.stringify(certFiles || []),
        certStatus: 1,
      });
      ctx.body = {
        code: 200,
        success: true,
        message: "认证申请已提交",
        data: exists,
      };
      return;
    }

    const photographer = await ctx.model.Photographer.create({
      userId,
      bio,
      serviceCity,
      styleTags,
      certFiles: JSON.stringify(certFiles || []),
      certStatus: 1,
    });

    // 切换用户角色
    await ctx.model.User.update(
      { currentRole: "photographer" },
      { where: { id: userId } },
    );

    ctx.body = {
      code: 200,
      success: true,
      message: "认证申请已提交",
      data: photographer,
    };
  }

  // 更新摄影师主页
  async updateProfile() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { bio, serviceCity, styleTags, coverImage, canVisit, canUrgent } =
      ctx.request.body;

    const photographer = await ctx.model.Photographer.findOne({
      where: { userId },
    });
    if (!photographer) ctx.throw(404, "摄影师信息不存在");

    await photographer.update({
      bio,
      serviceCity,
      styleTags,
      coverImage,
      canVisit,
      canUrgent,
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "更新成功",
      data: photographer,
    };
  }

  // 摄影师列表（多维度筛选）
  async list() {
    const { ctx } = this;
    const {
      city,
      minPrice,
      maxPrice,
      style,
      minScore,
      canVisit,
      canUrgent,
      page = 1,
      pageSize = 20,
    } = ctx.query;
    const { Op } = ctx.app.Sequelize;

    const where = { certStatus: 2, status: 1 };
    if (city) where.serviceCity = { [Op.like]: `%${city}%` };
    if (style) where.styleTags = { [Op.like]: `%${style}%` };
    if (minScore) where.avgScore = { [Op.gte]: parseFloat(minScore) };
    if (canVisit) where.canVisit = parseInt(canVisit);
    if (canUrgent) where.canUrgent = parseInt(canUrgent);

    const { count, rows } = await ctx.model.Photographer.findAndCountAll({
      where,
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "avatar", "city"],
        },
      ],
      order: [
        ["level", "DESC"],
        ["avgScore", "DESC"],
        ["orderCount", "DESC"],
      ],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
    });

    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: {
        total: count,
        list: rows,
        page: parseInt(page),
        pageSize: parseInt(pageSize),
      },
    };
  }

  // 摄影师详情
  async detail() {
    const { ctx } = this;
    const { id } = ctx.params;

    const photographer = await ctx.model.Photographer.findByPk(id, {
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "avatar", "city"],
        },
      ],
    });
    if (!photographer) ctx.throw(404, "摄影师不存在");

    // 查询套餐
    const services = await ctx.model.Service.findAll({
      where: { photographerId: id, status: 1 },
    });
    // 查询作品集（公开的）
    const portfolios = await ctx.model.Portfolio.findAll({
      where: { photographerId: id, auditStatus: 1 },
      limit: 12,
      order: [["createdAt", "DESC"]],
    });

    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { ...photographer.toJSON(), services, portfolios },
    };
  }

  // 附近摄影师
  async nearby() {
    const { ctx } = this;
    const { city } = ctx.query;
    const { Op } = ctx.app.Sequelize;
    const where = { certStatus: 2, status: 1 };
    if (city) where.serviceCity = { [Op.like]: `%${city}%` };

    const rows = await ctx.model.Photographer.findAll({
      where,
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "avatar", "city"],
        },
      ],
      order: [["orderCount", "DESC"]],
      limit: 20,
    });
    ctx.body = { code: 200, success: true, message: "ok", data: rows };
  }

  // 提交专业认证材料
  async certification() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { certFiles } = ctx.request.body;

    const photographer = await ctx.model.Photographer.findOne({
      where: { userId },
    });
    if (!photographer) ctx.throw(404, "请先申请摄影师");

    await photographer.update({
      certFiles: JSON.stringify(certFiles || []),
      certStatus: 1,
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "材料已提交，等待审核",
      data: null,
    };
  }
}

module.exports = PhotographerController;
