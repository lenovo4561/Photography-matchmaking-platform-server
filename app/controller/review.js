"use strict";

const { Controller } = require("egg");

class ReviewController extends Controller {
  // 发布评价
  async create() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const {
      orderId,
      qualityScore,
      serviceScore,
      timeScore,
      content,
      images,
      isAnonymous,
    } = ctx.request.body;

    const order = await ctx.model.Order.findOne({
      where: { id: orderId, buyerId: userId, status: "completed" },
    });
    if (!order) ctx.throw(400, "订单不存在或未完成");

    const exists = await ctx.model.Review.findOne({ where: { orderId } });
    if (exists) ctx.throw(400, "已评价");

    const total =
      ((qualityScore || 5) + (serviceScore || 5) + (timeScore || 5)) / 3;
    const review = await ctx.model.Review.create({
      orderId,
      buyerId: userId,
      photographerId: order.photographerId,
      qualityScore: qualityScore || 5,
      serviceScore: serviceScore || 5,
      timeScore: timeScore || 5,
      totalScore: parseFloat(total.toFixed(1)),
      content: content || "",
      images: JSON.stringify(images || []),
      isAnonymous: isAnonymous ? 1 : 0,
    });

    // 更新摄影师平均评分
    const allReviews = await ctx.model.Review.findAll({
      where: { photographerId: order.photographerId },
    });
    const avg =
      allReviews.reduce((s, r) => s + r.totalScore, 0) / allReviews.length;
    await ctx.model.Photographer.update(
      { avgScore: parseFloat(avg.toFixed(1)), reviewCount: allReviews.length },
      { where: { id: order.photographerId } },
    );

    ctx.body = { code: 200, success: true, message: "评价成功", data: review };
  }

  // 摄影师评价列表
  async list() {
    const { ctx } = this;
    const { id } = ctx.params;
    const { page = 1, pageSize = 20 } = ctx.query;

    const { count, rows } = await ctx.model.Review.findAndCountAll({
      where: { photographerId: id },
      include: [
        {
          model: ctx.model.User,
          as: "buyer",
          attributes: ["id", "nickname", "avatar"],
        },
      ],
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

  // 摄影师回复评价
  async reply() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { id } = ctx.params;
    const { reply } = ctx.request.body;
    const review = await ctx.model.Review.findByPk(id, {
      include: [{ model: ctx.model.Order, as: "order" }],
    });
    if (!review) ctx.throw(404, "评价不存在");
    const photographer = await ctx.model.Photographer.findOne({
      where: { userId, id: review.photographerId },
    });
    if (!photographer) ctx.throw(403, "无权回复");
    await review.update({ reply, replyAt: new Date() });
    ctx.body = { code: 200, success: true, message: "回复成功", data: review };
  }
}

module.exports = ReviewController;
