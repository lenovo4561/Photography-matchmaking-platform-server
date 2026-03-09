"use strict";

/**
 * @param {Egg.Application} app - egg application
 */
module.exports = (app) => {
  const { router, controller } = app;

  // ==================== 认证模块 ====================
  router.post("/api/auth/sendSms", controller.auth.sendSms);
  router.post("/api/auth/register", controller.auth.register);
  router.post("/api/auth/login", controller.auth.login);
  router.post("/api/auth/loginBySms", controller.auth.loginBySms);
  router.get("/api/auth/profile", controller.auth.profile);
  router.put("/api/auth/profile", controller.auth.updateProfile);
  router.post("/api/auth/switch-role", controller.auth.switchRole);
  router.post("/api/auth/realname", controller.auth.realname);
  router.post("/api/auth/upload-avatar", controller.auth.uploadAvatar);

  // ==================== 管理员 ====================
  router.post("/api/admin/login", controller.admin.login);
  router.get("/api/admin/dashboard", controller.admin.dashboard);
  router.get("/api/admin/users", controller.admin.users);
  router.put("/api/admin/users/:id/ban", controller.admin.banUser);
  router.get("/api/admin/photographers", controller.admin.photographers);
  router.put(
    "/api/admin/photographers/:id/approve",
    controller.admin.approvePhotographer,
  );
  router.put(
    "/api/admin/photographers/:id/reject",
    controller.admin.rejectPhotographer,
  );
  router.get("/api/admin/portfolios", controller.admin.portfolios);
  router.put(
    "/api/admin/portfolios/:id/approve",
    controller.admin.approvePortfolio,
  );
  router.put(
    "/api/admin/portfolios/:id/reject",
    controller.admin.rejectPortfolio,
  );
  router.get("/api/admin/orders", controller.admin.orders);
  router.get("/api/admin/withdrawals", controller.admin.withdrawals);
  router.put(
    "/api/admin/withdrawals/:id/approve",
    controller.admin.approveWithdrawal,
  );
  router.put(
    "/api/admin/withdrawals/:id/reject",
    controller.admin.rejectWithdrawal,
  );
  router.get("/api/admin/reports", controller.admin.reports);
  router.put("/api/admin/reports/:id/handle", controller.admin.handleReport);
  router.get("/api/admin/distributors", controller.admin.distributors);

  // ==================== 摄影师模块 ====================
  router.post("/api/photographer/apply", controller.photographer.apply);
  router.put(
    "/api/photographer/profile",
    controller.photographer.updateProfile,
  );
  router.get("/api/photographer/list", controller.photographer.list);
  router.get("/api/photographer/nearby", controller.photographer.nearby);
  router.get("/api/photographer/:id", controller.photographer.detail);
  router.put(
    "/api/photographer/certification",
    controller.photographer.certification,
  );

  // ==================== 作品集模块 ====================
  router.post("/api/portfolio", controller.portfolio.create);
  router.get("/api/portfolio/list", controller.portfolio.list);
  router.get("/api/portfolio/:id", controller.portfolio.detail);
  router.put("/api/portfolio/:id", controller.portfolio.update);
  router.delete("/api/portfolio/:id", controller.portfolio.delete);
  router.post("/api/portfolio/:id/items", controller.portfolio.uploadItems);
  router.delete(
    "/api/portfolio/:id/items/:itemId",
    controller.portfolio.deleteItem,
  );
  router.post(
    "/api/portfolio/:id/watermark",
    controller.portfolio.setWatermark,
  );
  router.post("/api/portfolio/:id/unlock", controller.portfolio.unlock);
  router.post("/api/portfolio/:id/like", controller.portfolio.like);
  router.post("/api/portfolio/:id/report", controller.portfolio.report);

  // ==================== 套餐模块 ====================
  router.post("/api/service", controller.service.create);
  router.get("/api/service/list", controller.service.list);
  router.get("/api/service/:id", controller.service.detail);
  router.put("/api/service/:id", controller.service.update);
  router.delete("/api/service/:id", controller.service.delete);

  // ==================== 档期模块 ====================
  router.post("/api/schedule/batch", controller.schedule.batchSet);
  router.get("/api/schedule/:photographerId", controller.schedule.get);
  router.put("/api/schedule/:id", controller.schedule.update);

  // ==================== 订单模块 ====================
  router.post("/api/order", controller.order.create);
  router.get("/api/order/list", controller.order.list);
  router.get("/api/order/:id", controller.order.detail);
  router.put("/api/order/:id/accept", controller.order.accept);
  router.put("/api/order/:id/reject", controller.order.reject);
  router.put("/api/order/:id/reschedule", controller.order.reschedule);
  router.put("/api/order/:id/deliver", controller.order.deliver);
  router.put("/api/order/:id/confirm", controller.order.confirm);
  router.put("/api/order/:id/cancel", controller.order.cancel);
  router.post("/api/order/:id/refund", controller.order.applyRefund);
  router.put("/api/order/:id/refund/approve", controller.order.approveRefund);
  router.put("/api/order/:id/refund/arbitrate", controller.order.arbitrate);

  // ==================== IM消息模块 ====================
  router.get("/api/message/sessions", controller.message.sessions);
  router.get("/api/message/:sessionId", controller.message.history);
  router.post("/api/message/send", controller.message.send);

  // ==================== 评价模块 ====================
  router.post("/api/review", controller.review.create);
  router.get("/api/review/photographer/:id", controller.review.list);
  router.put("/api/review/:id/reply", controller.review.reply);

  // ==================== 分销模块 ====================
  router.post("/api/distributor/join", controller.distributor.join);
  router.get("/api/distributor/profile", controller.distributor.profile);
  router.get("/api/distributor/stats", controller.distributor.stats);
  router.get(
    "/api/distributor/commissions",
    controller.distributor.commissions,
  );
  router.get("/api/distributor/poster", controller.distributor.poster);
  router.post("/api/distributor/withdraw", controller.distributor.withdraw);

  // ==================== 账户模块 ====================
  router.get("/api/account/balance", controller.account.balance);
  router.get("/api/account/bills", controller.account.bills);
  router.post("/api/account/withdraw", controller.account.withdraw);
  router.get("/api/account/withdrawals", controller.account.withdrawals);

  // ==================== 文件上传 ====================
  router.post("/api/upload/image", controller.upload.image);
  router.post("/api/upload/video", controller.upload.video);

  // ==================== 通知 ====================
  router.get("/api/notification/list", controller.notification.list);
  router.put("/api/notification/read-all", controller.notification.readAll);

  // ==================== 系统配置（Banner / 分类） ====================
  router.get("/api/config/banners", controller.config.banners);
  router.get("/api/config/categories", controller.config.categories);
};
