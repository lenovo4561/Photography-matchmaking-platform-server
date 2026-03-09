"use strict";

const { Controller } = require("egg");

class PortfolioController extends Controller {
  // 创建作品集
  async create() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { title, description, category, accessType, price, watermarkConfig } =
      ctx.request.body;

    const photographer = await ctx.model.Photographer.findOne({
      where: { userId },
    });
    if (!photographer) ctx.throw(403, "请先完成摄影师认证");

    const portfolio = await ctx.model.Portfolio.create({
      photographerId: photographer.id,
      userId,
      title,
      description,
      category: category || "portrait",
      accessType: accessType || "public",
      price: price || 0,
      watermarkConfig: JSON.stringify(watermarkConfig || {}),
      auditStatus: 0,
    });

    ctx.body = {
      code: 200,
      success: true,
      message: "创建成功，等待审核",
      data: portfolio,
    };
  }

  // 修改作品集
  async update() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const portfolio = await ctx.model.Portfolio.findOne({
      where: { id, userId },
    });
    if (!portfolio) ctx.throw(404, "作品集不存在");

    const { title, description, category, accessType, price, watermarkConfig } =
      ctx.request.body;
    await portfolio.update({
      title,
      description,
      category,
      accessType,
      price,
      watermarkConfig: JSON.stringify(watermarkConfig || {}),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "更新成功",
      data: portfolio,
    };
  }

  // 删除作品集
  async delete() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const portfolio = await ctx.model.Portfolio.findOne({
      where: { id, userId },
    });
    if (!portfolio) ctx.throw(404, "作品集不存在");
    await portfolio.destroy();
    ctx.body = { code: 200, success: true, message: "删除成功", data: null };
  }

  // 作品集详情（含权限控制）
  async detail() {
    const { ctx } = this;
    const { id } = ctx.params;
    const currentUserId = ctx.state.user ? ctx.state.user.id : null;

    const portfolio = await ctx.model.Portfolio.findByPk(id, {
      include: [
        {
          model: ctx.model.User,
          as: "user",
          attributes: ["id", "nickname", "avatar"],
        },
      ],
    });
    if (!portfolio) ctx.throw(404, "作品集不存在");

    // 增加浏览量
    await portfolio.increment("viewCount");

    // 查询图片列表
    let items = await ctx.model.PortfolioItem.findAll({
      where: { portfolioId: id },
      order: [["sortOrder", "ASC"]],
    });

    // 权限控制
    let hasAccess = false;
    if (portfolio.accessType === "public") {
      hasAccess = true;
    } else if (portfolio.accessType === "paid") {
      hasAccess = portfolio.userId === currentUserId;
      if (!hasAccess && currentUserId) {
        const unlock = await ctx.model.PortfolioUnlock.findOne({
          where: { userId: currentUserId, portfolioId: id },
        });
        hasAccess = !!unlock;
      }
    } else if (portfolio.accessType === "private") {
      hasAccess = portfolio.userId === currentUserId;
    }

    // 无权限时替换originalUrl为thumbUrl
    if (!hasAccess) {
      items = items.map((item) => {
        const i = item.toJSON();
        i.originalUrl = i.thumbUrl;
        return i;
      });
    }

    // 是否已收藏
    let isLiked = false;
    if (currentUserId) {
      const like = await ctx.model.PortfolioLike.findOne({
        where: { userId: currentUserId, portfolioId: id },
      });
      isLiked = !!like;
    }

    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { ...portfolio.toJSON(), items, hasAccess, isLiked },
    };
  }

  // 摄影师作品集列表
  async list() {
    const { ctx } = this;
    const { photographerId, category, page = 1, pageSize = 20 } = ctx.query;
    const where = { auditStatus: 1 };
    if (photographerId) where.photographerId = photographerId;
    if (category) where.category = category;

    const { count, rows } = await ctx.model.Portfolio.findAndCountAll({
      where,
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

  // 上传作品图片/视频
  async uploadItems() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const portfolio = await ctx.model.Portfolio.findOne({
      where: { id, userId },
    });
    if (!portfolio) ctx.throw(404, "作品集不存在");

    const files = ctx.request.files;
    if (!files || files.length === 0) ctx.throw(400, "请上传文件");

    const saved = [];
    for (const file of files) {
      const url = await ctx.service.upload.saveFile(file, "portfolio");
      const item = await ctx.model.PortfolioItem.create({
        portfolioId: portfolio.id,
        photographerId: portfolio.photographerId,
        fileType: file.mime.startsWith("video") ? "video" : "image",
        originalUrl: url,
        thumbUrl: url,
        sortOrder: saved.length,
      });
      saved.push(item);
    }

    await portfolio.update({ itemCount: portfolio.itemCount + saved.length });
    ctx.body = { code: 200, success: true, message: "上传成功", data: saved };
  }

  // 删除单张作品
  async deleteItem() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id, itemId } = ctx.params;
    const portfolio = await ctx.model.Portfolio.findOne({
      where: { id, userId },
    });
    if (!portfolio) ctx.throw(404, "作品集不存在");
    await ctx.model.PortfolioItem.destroy({
      where: { id: itemId, portfolioId: id },
    });
    ctx.body = { code: 200, success: true, message: "删除成功", data: null };
  }

  // 设置水印
  async setWatermark() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const portfolio = await ctx.model.Portfolio.findOne({
      where: { id, userId },
    });
    if (!portfolio) ctx.throw(404, "作品集不存在");
    await portfolio.update({
      watermarkConfig: JSON.stringify(ctx.request.body),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "水印设置成功",
      data: null,
    };
  }

  // 付费解锁
  async unlock() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const portfolio = await ctx.model.Portfolio.findByPk(id);
    if (!portfolio) ctx.throw(404, "作品集不存在");
    if (portfolio.accessType !== "paid") ctx.throw(400, "该作品集无需付费");

    const exists = await ctx.model.PortfolioUnlock.findOne({
      where: { userId, portfolioId: id },
    });
    if (exists) {
      ctx.body = { code: 200, success: true, message: "已解锁", data: null };
      return;
    }

    // 扣余额
    const account = await ctx.model.Account.findOne({ where: { userId } });
    if (!account || account.balance < portfolio.price)
      ctx.throw(400, "余额不足，请先充值");

    await account.decrement("balance", { by: portfolio.price });
    await ctx.model.PortfolioUnlock.create({
      userId,
      portfolioId: id,
      amount: portfolio.price,
    });

    // 给摄影师加钱（简化：直接加）
    const photoAccount = await ctx.model.Account.findOne({
      where: { userId: portfolio.userId },
    });
    if (photoAccount)
      await photoAccount.increment("balance", { by: portfolio.price * 0.9 });

    ctx.body = { code: 200, success: true, message: "解锁成功", data: null };
  }

  // 收藏/取消收藏
  async like() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const exists = await ctx.model.PortfolioLike.findOne({
      where: { userId, portfolioId: id },
    });
    if (exists) {
      await exists.destroy();
      await ctx.model.Portfolio.decrement("likeCount", { where: { id } });
      ctx.body = {
        code: 200,
        success: true,
        message: "已取消收藏",
        data: { liked: false },
      };
    } else {
      await ctx.model.PortfolioLike.create({ userId, portfolioId: id });
      await ctx.model.Portfolio.increment("likeCount", { where: { id } });
      ctx.body = {
        code: 200,
        success: true,
        message: "已收藏",
        data: { liked: true },
      };
    }
  }

  // 侵权举报
  async report() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { reason, description, evidenceImages } = ctx.request.body;
    await ctx.model.Report.create({
      reporterId: userId,
      targetType: "portfolio",
      targetId: id,
      reason,
      description,
      evidenceImages: JSON.stringify(evidenceImages || []),
    });
    ctx.body = {
      code: 200,
      success: true,
      message: "举报已提交，平台将在24小时内处理",
      data: null,
    };
  }
}

module.exports = PortfolioController;
