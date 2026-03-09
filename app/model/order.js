"use strict";

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, TINYINT, DECIMAL, DATE, NOW, DATEONLY } =
    app.Sequelize;

  const Order = app.model.define(
    "Order",
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      // 订单号
      orderNo: { type: STRING(30), allowNull: false, unique: true },
      // 买家（需求方）
      buyerId: { type: INTEGER, allowNull: false },
      // 卖家（摄影师用户ID）
      sellerId: { type: INTEGER, allowNull: false },
      // 摄影师ID
      photographerId: { type: INTEGER, allowNull: false },
      // 套餐ID（拍摄订单）
      serviceId: { type: INTEGER, defaultValue: 0 },
      // 作品集ID（作品购买订单）
      portfolioId: { type: INTEGER, defaultValue: 0 },
      // 订单类型 service/artwork
      orderType: { type: STRING(20), defaultValue: "service" },
      // 订单标题
      title: { type: STRING(200), defaultValue: "" },
      // 拍摄时间
      shootDate: { type: DATEONLY, allowNull: true },
      // 拍摄地点
      shootLocation: { type: STRING(200), defaultValue: "" },
      // 拍摄人数
      peopleCount: { type: INTEGER, defaultValue: 1 },
      // 风格需求
      styleRequire: { type: STRING(500), defaultValue: "" },
      // 备注
      remark: { type: TEXT, defaultValue: "" },
      // 订单金额
      amount: { type: DECIMAL(10, 2), allowNull: false },
      // 平台抽成
      platformFee: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 实际到账
      settleAmount: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 分销佣金（推广员）
      commissionAmount: { type: DECIMAL(10, 2), defaultValue: 0 },
      // 推广员ID
      distributorId: { type: INTEGER, defaultValue: 0 },
      // 状态: pending_accept/accepted/rejected/shooting/delivering/completed/cancelled/refunding/refunded
      status: { type: STRING(30), defaultValue: "pending_accept" },
      // 取消/退款原因
      cancelReason: { type: STRING(500), defaultValue: "" },
      // 交付作品URL列表（JSON）
      deliveryFiles: { type: TEXT, defaultValue: "[]" },
      // 仲裁结果
      arbitrateResult: { type: STRING(500), defaultValue: "" },
      // 支付时间
      paidAt: { type: DATE, allowNull: true },
      // 确认收货时间
      confirmedAt: { type: DATE, allowNull: true },
      // 结算时间
      settledAt: { type: DATE, allowNull: true },
      createdAt: { type: DATE, defaultValue: NOW },
      updatedAt: { type: DATE, defaultValue: NOW },
    },
    {
      tableName: "orders",
    },
  );

  return Order;
};
