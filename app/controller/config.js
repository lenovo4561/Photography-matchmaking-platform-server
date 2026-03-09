"use strict";

const { Controller } = require("egg");

class ConfigController extends Controller {
  /**
   * GET /api/config/banners
   * 获取所有启用的 Banner 列表（按 sort 升序）
   */
  async banners() {
    const { ctx } = this;
    const banners = await ctx.model.Banner.findAll({
      where: { status: 1 },
      order: [
        ["sort", "ASC"],
        ["id", "ASC"],
      ],
      attributes: ["id", "image", "title", "link", "sort"],
    });
    ctx.body = { code: 200, success: true, data: banners };
  }

  /**
   * GET /api/config/categories
   * 获取所有启用的分类列表（按 sort 升序）
   */
  async categories() {
    const { ctx } = this;
    const categories = await ctx.model.Category.findAll({
      where: { status: 1 },
      order: [
        ["sort", "ASC"],
        ["id", "ASC"],
      ],
      attributes: ["id", "key", "label", "image", "sort"],
    });
    ctx.body = { code: 200, success: true, data: categories };
  }
}

module.exports = ConfigController;
