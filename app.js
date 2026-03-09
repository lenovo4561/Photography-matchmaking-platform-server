"use strict";

class AppBootHook {
  constructor(app) {
    this.app = app;
  }

  async didReady() {
    const { app } = this;

    // 模型关联
    const {
      User,
      Photographer,
      Portfolio,
      PortfolioItem,
      Service,
      Order,
      Review,
      Distributor,
      Commission,
      Account,
      Bill,
      Withdrawal,
      Notification,
      Report,
      Schedule,
      Message,
      PortfolioLike,
      PortfolioUnlock,
    } = app.model;

    // User - Photographer
    User.hasOne(Photographer, { foreignKey: "userId", as: "photographer" });
    Photographer.belongsTo(User, { foreignKey: "userId", as: "user" });

    // Photographer - Portfolio
    Photographer.hasMany(Portfolio, {
      foreignKey: "photographerId",
      as: "portfolios",
    });
    Portfolio.belongsTo(Photographer, {
      foreignKey: "photographerId",
      as: "photographer",
    });

    // Portfolio - User
    User.hasMany(Portfolio, { foreignKey: "userId", as: "myPortfolios" });
    Portfolio.belongsTo(User, { foreignKey: "userId", as: "user" });

    // Portfolio - PortfolioItem
    Portfolio.hasMany(PortfolioItem, {
      foreignKey: "portfolioId",
      as: "items",
    });
    PortfolioItem.belongsTo(Portfolio, {
      foreignKey: "portfolioId",
      as: "portfolio",
    });

    // Photographer - Service
    Photographer.hasMany(Service, {
      foreignKey: "photographerId",
      as: "services",
    });
    Service.belongsTo(Photographer, {
      foreignKey: "photographerId",
      as: "photographer",
    });

    // Order - User (buyer/seller)
    Order.belongsTo(User, { foreignKey: "buyerId", as: "buyer" });
    Order.belongsTo(User, { foreignKey: "sellerId", as: "seller" });

    // Order - Review
    Order.hasOne(Review, { foreignKey: "orderId", as: "review" });
    Review.belongsTo(Order, { foreignKey: "orderId", as: "order" });
    Review.belongsTo(User, { foreignKey: "buyerId", as: "buyer" });

    // Distributor - User
    User.hasOne(Distributor, { foreignKey: "userId", as: "distributor" });
    Distributor.belongsTo(User, { foreignKey: "userId", as: "user" });

    // User - Account
    User.hasOne(Account, { foreignKey: "userId", as: "account" });
    Account.belongsTo(User, { foreignKey: "userId", as: "user" });

    // 同步数据库（开发环境用 alter:true，生产环境关闭）
    try {
      await app.model.sync({ alter: true });
      app.logger.info("[数据库] 表结构已同步");

      // 初始化管理员账号（如果不存在）
      const bcrypt = require("bcryptjs");
      const adminExists = await User.findOne({ where: { isAdmin: 1 } });
      if (!adminExists) {
        const admin = await User.create({
          phone: "10000000000",
          password: bcrypt.hashSync("admin123456", 10),
          nickname: "超级管理员",
          isAdmin: 1,
          realnameStatus: 2,
          status: 1,
        });
        await Account.create({ userId: admin.id });
        app.logger.info(
          "[初始化] 管理员账号创建成功，手机号：10000000000，密码：admin123456",
        );
      }
    } catch (e) {
      app.logger.error("[数据库] 同步失败：", e.message);
    }
  }
}

module.exports = AppBootHook;
