/*
 Navicat Premium Dump SQL

 Source Server         : photo-match-platform
 Source Server Type    : MySQL
 Source Server Version : 80044 (8.0.44)
 Source Host           : localhost:3306
 Source Schema         : photo-match-platform

 Target Server Type    : MySQL
 Target Server Version : 80044 (8.0.44)
 File Encoding         : 65001

 Date: 06/03/2026 18:38:11
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for accounts
-- ----------------------------
DROP TABLE IF EXISTS `accounts`;
CREATE TABLE `accounts`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `balance` decimal(12, 2) NULL DEFAULT 0.00,
  `frozenBalance` decimal(12, 2) NULL DEFAULT 0.00,
  `totalIncome` decimal(12, 2) NULL DEFAULT 0.00,
  `totalWithdraw` decimal(12, 2) NULL DEFAULT 0.00,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `userId`(`userId` ASC) USING BTREE,
  CONSTRAINT `accounts_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 8 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of accounts
-- ----------------------------
INSERT INTO `accounts` VALUES (1, 1, 0.00, 0.00, 0.00, 0.00, '2026-03-06 11:48:38', '2026-03-06 11:48:38');
INSERT INTO `accounts` VALUES (2, 2, 0.00, 0.00, 0.00, 0.00, '2026-03-06 13:28:29', '2026-03-06 13:28:29');
INSERT INTO `accounts` VALUES (3, 3, 0.00, 0.00, 0.00, 0.00, '2026-03-06 13:31:19', '2026-03-06 13:31:19');
INSERT INTO `accounts` VALUES (4, 4, 0.00, 0.00, 0.00, 0.00, '2026-03-06 14:44:45', '2026-03-06 14:44:45');
INSERT INTO `accounts` VALUES (5, 5, 0.00, 0.00, 0.00, 0.00, '2026-03-06 14:59:03', '2026-03-06 14:59:03');
INSERT INTO `accounts` VALUES (6, 6, 0.00, 0.00, 0.00, 0.00, '2026-03-06 16:02:42', '2026-03-06 16:02:42');
INSERT INTO `accounts` VALUES (7, 7, 0.00, 0.00, 0.00, 0.00, '2026-03-06 16:02:42', '2026-03-06 16:02:42');

-- ----------------------------
-- Table structure for banners
-- ----------------------------
DROP TABLE IF EXISTS `banners`;
CREATE TABLE `banners`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `image` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '',
  `link` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '',
  `sort` int NULL DEFAULT 0,
  `status` tinyint NULL DEFAULT 1,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of banners
-- ----------------------------
INSERT INTO `banners` VALUES (1, 'https://images.unsplash.com/photo-1519741497674-611481863552?w=750&auto=format&fit=crop&q=80', '婚礼跟拍 · 见证最美时刻', '', 1, 1, NULL, NULL);
INSERT INTO `banners` VALUES (2, 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=750&auto=format&fit=crop&q=80', '专业写真 · 定格美好瞬间', '', 2, 1, NULL, NULL);
INSERT INTO `banners` VALUES (3, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=750&auto=format&fit=crop&q=80', '商业拍摄 · 让产品更出彩', '', 3, 1, NULL, NULL);

-- ----------------------------
-- Table structure for bills
-- ----------------------------
DROP TABLE IF EXISTS `bills`;
CREATE TABLE `bills`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `relatedId` int NULL DEFAULT 0,
  `billType` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'order_income',
  `amount` decimal(10, 2) NULL DEFAULT 0.00,
  `balance` decimal(12, 2) NULL DEFAULT 0.00,
  `description` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of bills
-- ----------------------------

-- ----------------------------
-- Table structure for categories
-- ----------------------------
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `key` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `label` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `image` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '',
  `sort` int NULL DEFAULT 0,
  `status` tinyint NULL DEFAULT 1,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `key`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_2`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_3`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_4`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_5`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_6`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_7`(`key` ASC) USING BTREE,
  UNIQUE INDEX `key_8`(`key` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 9 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of categories
-- ----------------------------
INSERT INTO `categories` VALUES (1, 'portrait', '个人写真', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&auto=format&fit=crop&q=80', 1, 1, NULL, NULL);
INSERT INTO `categories` VALUES (2, 'wedding', '婚礼跟拍', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=200&auto=format&fit=crop&q=80', 2, 1, NULL, NULL);
INSERT INTO `categories` VALUES (3, 'commercial', '商业拍摄', 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=200&auto=format&fit=crop&q=80', 3, 1, NULL, NULL);
INSERT INTO `categories` VALUES (4, 'family', '亲子家庭', 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=200&auto=format&fit=crop&q=80', 4, 1, NULL, NULL);
INSERT INTO `categories` VALUES (5, 'graduation', '毕业照', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200&auto=format&fit=crop&q=80', 5, 1, NULL, NULL);
INSERT INTO `categories` VALUES (6, 'travel', '旅拍', 'https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?w=200&auto=format&fit=crop&q=80', 6, 1, NULL, NULL);
INSERT INTO `categories` VALUES (7, 'event', '活动会议', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200&auto=format&fit=crop&q=80', 7, 1, NULL, NULL);
INSERT INTO `categories` VALUES (8, 'product', '产品拍摄', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80', 8, 1, NULL, NULL);

-- ----------------------------
-- Table structure for commissions
-- ----------------------------
DROP TABLE IF EXISTS `commissions`;
CREATE TABLE `commissions`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `distributorId` int NOT NULL,
  `userId` int NOT NULL,
  `orderId` int NOT NULL,
  `commissionType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'l1',
  `orderAmount` decimal(10, 2) NULL DEFAULT 0.00,
  `rate` decimal(6, 4) NULL DEFAULT 0.0500,
  `amount` decimal(10, 2) NULL DEFAULT 0.00,
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'pending',
  `settledAt` datetime NULL DEFAULT NULL,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of commissions
-- ----------------------------

-- ----------------------------
-- Table structure for distributors
-- ----------------------------
DROP TABLE IF EXISTS `distributors`;
CREATE TABLE `distributors`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NOT NULL,
  `parentId` int NULL DEFAULT 0,
  `level` tinyint NULL DEFAULT 1,
  `inviteCount` int NULL DEFAULT 0,
  `totalTradeAmount` decimal(12, 2) NULL DEFAULT 0.00,
  `totalCommission` decimal(12, 2) NULL DEFAULT 0.00,
  `pendingCommission` decimal(12, 2) NULL DEFAULT 0.00,
  `settledCommission` decimal(12, 2) NULL DEFAULT 0.00,
  `frozenCommission` decimal(12, 2) NULL DEFAULT 0.00,
  `city` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `status` tinyint NULL DEFAULT 1,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `userId`(`userId` ASC) USING BTREE,
  UNIQUE INDEX `code`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_2`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_3`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_4`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_5`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_6`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_7`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_8`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_9`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_10`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_11`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_12`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_13`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_14`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_15`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_16`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_17`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_18`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_19`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_20`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_21`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_22`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_23`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_24`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_25`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_26`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_27`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_28`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_29`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_30`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_31`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_32`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_33`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_34`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_35`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_36`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_37`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_38`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_39`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_40`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_41`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_42`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_43`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_44`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_45`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_46`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_47`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_48`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_49`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_50`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_51`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_52`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_53`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_54`(`code` ASC) USING BTREE,
  UNIQUE INDEX `code_55`(`code` ASC) USING BTREE,
  CONSTRAINT `distributors_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of distributors
-- ----------------------------

-- ----------------------------
-- Table structure for messages
-- ----------------------------
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `sessionId` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NOT NULL,
  `senderId` int NOT NULL,
  `receiverId` int NOT NULL,
  `msgType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'text',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `mediaUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `isRead` tinyint NULL DEFAULT 0,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 36 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of messages
-- ----------------------------
INSERT INTO `messages` VALUES (1, '1_4', 4, 1, 'text', '1', '', 0, '2026-03-06 15:35:41', '2026-03-06 15:35:41');
INSERT INTO `messages` VALUES (2, '2_4', 4, 2, 'text', '2', '', 1, '2026-03-06 15:52:56', '2026-03-06 16:32:33');
INSERT INTO `messages` VALUES (3, '6_7', 6, 7, 'text', '123', '', 1, '2026-03-06 16:07:17', '2026-03-06 16:07:24');
INSERT INTO `messages` VALUES (4, '6_7', 7, 6, 'text', '345', '', 1, '2026-03-06 16:07:35', '2026-03-06 16:07:45');
INSERT INTO `messages` VALUES (5, '6_7', 7, 6, 'text', '123', '', 1, '2026-03-06 16:08:44', '2026-03-06 16:13:40');
INSERT INTO `messages` VALUES (6, '6_7', 6, 7, 'text', '234', '', 1, '2026-03-06 16:08:49', '2026-03-06 16:13:40');
INSERT INTO `messages` VALUES (7, '6_7', 7, 6, 'text', '1', '', 1, '2026-03-06 16:18:19', '2026-03-06 16:18:24');
INSERT INTO `messages` VALUES (8, '6_7', 7, 6, 'text', '123', '', 1, '2026-03-06 16:18:22', '2026-03-06 16:18:24');
INSERT INTO `messages` VALUES (9, '6_7', 7, 6, 'text', '4', '', 1, '2026-03-06 16:18:27', '2026-03-06 16:20:21');
INSERT INTO `messages` VALUES (10, '6_7', 7, 6, 'text', '7', '', 1, '2026-03-06 16:18:31', '2026-03-06 16:20:21');
INSERT INTO `messages` VALUES (11, '6_7', 7, 6, 'text', '2', '', 1, '2026-03-06 16:25:01', '2026-03-06 16:29:36');
INSERT INTO `messages` VALUES (12, '6_7', 7, 6, 'text', '345', '', 1, '2026-03-06 16:25:06', '2026-03-06 16:29:36');
INSERT INTO `messages` VALUES (13, '6_7', 7, 6, 'text', '1', '', 0, '2026-03-06 16:33:08', '2026-03-06 16:33:08');
INSERT INTO `messages` VALUES (14, '7_7', 7, 7, 'text', '1', '', 1, '2026-03-06 16:33:23', '2026-03-06 16:33:31');
INSERT INTO `messages` VALUES (15, '2_7', 2, 7, 'text', '1', '', 1, '2026-03-06 16:33:58', '2026-03-06 16:34:37');
INSERT INTO `messages` VALUES (16, '2_7', 2, 7, 'text', '123', '', 1, '2026-03-06 16:34:04', '2026-03-06 16:34:37');
INSERT INTO `messages` VALUES (17, '2_7', 7, 2, 'text', '1', '', 1, '2026-03-06 16:34:40', '2026-03-06 16:34:48');
INSERT INTO `messages` VALUES (18, '2_7', 2, 7, 'text', '123', '', 1, '2026-03-06 16:35:00', '2026-03-06 16:35:08');
INSERT INTO `messages` VALUES (19, '2_7', 2, 7, 'text', '456465465465', '', 1, '2026-03-06 16:35:09', '2026-03-06 16:35:14');
INSERT INTO `messages` VALUES (20, '7_7', 7, 7, 'text', '1', '', 1, '2026-03-06 16:39:30', '2026-03-06 16:39:52');
INSERT INTO `messages` VALUES (21, '7_7', 7, 7, 'text', '1', '', 1, '2026-03-06 16:39:54', '2026-03-06 16:40:15');
INSERT INTO `messages` VALUES (22, '7_7', 7, 7, 'text', '21', '', 1, '2026-03-06 16:39:57', '2026-03-06 16:40:15');
INSERT INTO `messages` VALUES (23, '2_4', 2, 4, 'text', '1', '', 0, '2026-03-06 16:40:13', '2026-03-06 16:40:13');
INSERT INTO `messages` VALUES (24, '2_4', 2, 4, 'text', '1', '', 0, '2026-03-06 16:42:36', '2026-03-06 16:42:36');
INSERT INTO `messages` VALUES (25, '2_7', 2, 7, 'text', '1', '', 1, '2026-03-06 16:42:54', '2026-03-06 16:42:59');
INSERT INTO `messages` VALUES (26, '2_7', 7, 2, 'text', '1', '', 1, '2026-03-06 16:43:01', '2026-03-06 16:43:08');
INSERT INTO `messages` VALUES (27, '2_7', 7, 2, 'text', '12332111222222', '', 1, '2026-03-06 16:43:05', '2026-03-06 16:43:08');
INSERT INTO `messages` VALUES (28, '2_7', 7, 2, 'text', '1', '', 1, '2026-03-06 16:47:46', '2026-03-06 16:47:48');
INSERT INTO `messages` VALUES (29, '2_7', 7, 2, 'text', '23', '', 1, '2026-03-06 16:47:50', '2026-03-06 16:47:58');
INSERT INTO `messages` VALUES (30, '2_7', 7, 2, 'text', '234', '', 1, '2026-03-06 16:47:52', '2026-03-06 16:47:58');
INSERT INTO `messages` VALUES (31, '2_7', 7, 2, 'text', '6546', '', 1, '2026-03-06 16:47:55', '2026-03-06 16:47:58');
INSERT INTO `messages` VALUES (32, '2_7', 7, 2, 'text', '1', '', 1, '2026-03-06 16:51:49', '2026-03-06 17:05:24');
INSERT INTO `messages` VALUES (33, '2_7', 7, 2, 'text', '1', '', 1, '2026-03-06 16:55:19', '2026-03-06 17:05:24');
INSERT INTO `messages` VALUES (34, '2_7', 7, 2, 'text', '123', '', 1, '2026-03-06 16:55:22', '2026-03-06 17:05:24');
INSERT INTO `messages` VALUES (35, '2_7', 7, 2, 'text', '1', '', 1, '2026-03-06 16:56:49', '2026-03-06 17:05:24');

-- ----------------------------
-- Table structure for notifications
-- ----------------------------
DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `notifyType` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'system',
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `relatedId` int NULL DEFAULT 0,
  `isRead` tinyint NULL DEFAULT 0,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of notifications
-- ----------------------------

-- ----------------------------
-- Table structure for orders
-- ----------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `orderNo` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NOT NULL,
  `buyerId` int NOT NULL,
  `sellerId` int NOT NULL,
  `photographerId` int NOT NULL,
  `serviceId` int NULL DEFAULT 0,
  `portfolioId` int NULL DEFAULT 0,
  `orderType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'service',
  `title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `shootDate` date NULL DEFAULT NULL,
  `shootLocation` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `peopleCount` int NULL DEFAULT 1,
  `styleRequire` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `remark` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `amount` decimal(10, 2) NOT NULL,
  `platformFee` decimal(10, 2) NULL DEFAULT 0.00,
  `settleAmount` decimal(10, 2) NULL DEFAULT 0.00,
  `commissionAmount` decimal(10, 2) NULL DEFAULT 0.00,
  `distributorId` int NULL DEFAULT 0,
  `status` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'pending_accept',
  `cancelReason` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `deliveryFiles` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `arbitrateResult` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `paidAt` datetime NULL DEFAULT NULL,
  `confirmedAt` datetime NULL DEFAULT NULL,
  `settledAt` datetime NULL DEFAULT NULL,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `orderNo`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_2`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_3`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_4`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_5`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_6`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_7`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_8`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_9`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_10`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_11`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_12`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_13`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_14`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_15`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_16`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_17`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_18`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_19`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_20`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_21`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_22`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_23`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_24`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_25`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_26`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_27`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_28`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_29`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_30`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_31`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_32`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_33`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_34`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_35`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_36`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_37`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_38`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_39`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_40`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_41`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_42`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_43`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_44`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_45`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_46`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_47`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_48`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_49`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_50`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_51`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_52`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_53`(`orderNo` ASC) USING BTREE,
  UNIQUE INDEX `orderNo_54`(`orderNo` ASC) USING BTREE,
  INDEX `buyerId`(`buyerId` ASC) USING BTREE,
  INDEX `sellerId`(`sellerId` ASC) USING BTREE,
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`buyerId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`sellerId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of orders
-- ----------------------------

-- ----------------------------
-- Table structure for photographers
-- ----------------------------
DROP TABLE IF EXISTS `photographers`;
CREATE TABLE `photographers`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `realname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `bio` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `serviceCity` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `styleTags` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `coverImage` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `certStatus` tinyint NULL DEFAULT 0,
  `certRejectReason` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `level` tinyint NULL DEFAULT 1,
  `orderCount` int NULL DEFAULT 0,
  `goodRate` float NULL DEFAULT 100,
  `avgScore` float NULL DEFAULT 5,
  `reviewCount` int NULL DEFAULT 0,
  `portfolioCount` int NULL DEFAULT 0,
  `canVisit` tinyint NULL DEFAULT 0,
  `canUrgent` tinyint NULL DEFAULT 1,
  `certFiles` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `status` tinyint NULL DEFAULT 1,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `userId`(`userId` ASC) USING BTREE,
  CONSTRAINT `photographers_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 13 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of photographers
-- ----------------------------
INSERT INTO `photographers` VALUES (1, 7, 'ZhangWei', '用镜头记录婚礼最真实的感动，10年婚礼摄影经验，每一个细节都不会错过。', 'Beijing', '婚礼跟拍,纪实温情', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop', 2, '', 3, 512, 100, 4.8, 56, 0, 0, 1, NULL, 1, NULL, '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (4, 8, '林晓薇', '专注日系清新人像写真，擅长捕捉自然光下的真实情感，让每张照片都充满温度。', '', '人像写真,日系清新', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop', 1, '', 1, 386, 98.5, 4.9, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (5, 9, '张雅琴', '合作品牌超100家，擅长时尚大片与商业广告摄影，画面精致有冲击力。', '', '商业广告,时尚大片', 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=600&auto=format&fit=crop', 1, '', 1, 274, 98.5, 4.9, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (6, 10, '王建国', '专注亲子家庭摄影，让家庭的温暖与爱永远留在照片里。', '', '亲子家庭,温馨记录', 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=600&auto=format&fit=crop', 1, '', 1, 198, 98.5, 4.7, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (7, 11, '李梦婷', '走遍30+国家，将旅途中最美的风景与故事定格，人文风光双修。', '', '旅拍纪实,人文风光', 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop', 1, '', 1, 632, 98.5, 5, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (8, 12, '赵宇轩', '专注毕业季写真，用镜头记录最美的青春时光，每年服务500+毕业生。', '', '毕业写真,青春定格', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop', 1, '', 1, 341, 98.5, 4.8, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (9, 13, '吴佳慧', '擅长产品静物与美食摄影，精细的光影控制让产品画面更具质感与吸引力。', '', '产品静物,光影艺术', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop', 1, '', 1, 457, 98.5, 4.9, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (10, 14, '刘志远', '专注活动现场与演出摄影，快速连拍技术捕捉每个精彩瞬间，反应迅速不错过。', '', '活动演出,现场抓拍', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop', 1, '', 1, 223, 98.5, 4.7, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (11, 15, '徐晨曦', '胶片质感爱好者，擅长复古风格人像，每一张都像是从时光相册里翻出来的。', '', '写真胶片,复古风格', 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&auto=format&fit=crop', 1, '', 1, 389, 98.5, 4.8, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');
INSERT INTO `photographers` VALUES (12, 16, '周雪莹', '专业儿童摄影师，从百天到十八岁，用温柔的镜头记录每个成长节点。', '', '儿童百天,成长记录', 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&auto=format&fit=crop', 1, '', 1, 508, 98.5, 4.9, 0, 0, 1, 1, NULL, 1, '2026-03-06 17:22:44', '2026-03-06 17:22:44');

-- ----------------------------
-- Table structure for portfolio_items
-- ----------------------------
DROP TABLE IF EXISTS `portfolio_items`;
CREATE TABLE `portfolio_items`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `portfolioId` int NOT NULL,
  `photographerId` int NOT NULL,
  `fileType` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'image',
  `originalUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `thumbUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `fileSize` int NULL DEFAULT 0,
  `width` int NULL DEFAULT 0,
  `height` int NULL DEFAULT 0,
  `sortOrder` int NULL DEFAULT 0,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `portfolioId`(`portfolioId` ASC) USING BTREE,
  CONSTRAINT `portfolio_items_ibfk_1` FOREIGN KEY (`portfolioId`) REFERENCES `portfolios` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of portfolio_items
-- ----------------------------

-- ----------------------------
-- Table structure for portfolio_likes
-- ----------------------------
DROP TABLE IF EXISTS `portfolio_likes`;
CREATE TABLE `portfolio_likes`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `portfolioId` int NOT NULL,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `portfolio_likes_user_id_portfolio_id`(`userId` ASC, `portfolioId` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of portfolio_likes
-- ----------------------------

-- ----------------------------
-- Table structure for portfolio_unlocks
-- ----------------------------
DROP TABLE IF EXISTS `portfolio_unlocks`;
CREATE TABLE `portfolio_unlocks`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `portfolioId` int NOT NULL,
  `orderId` int NULL DEFAULT 0,
  `amount` decimal(10, 2) NULL DEFAULT 0.00,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `portfolio_unlocks_user_id_portfolio_id`(`userId` ASC, `portfolioId` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of portfolio_unlocks
-- ----------------------------

-- ----------------------------
-- Table structure for portfolios
-- ----------------------------
DROP TABLE IF EXISTS `portfolios`;
CREATE TABLE `portfolios`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `photographerId` int NOT NULL,
  `userId` int NOT NULL,
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `coverImage` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `category` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'portrait',
  `accessType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'public',
  `price` decimal(10, 2) NULL DEFAULT 0.00,
  `watermarkConfig` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `auditStatus` tinyint NULL DEFAULT 0,
  `auditReason` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `itemCount` int NULL DEFAULT 0,
  `likeCount` int NULL DEFAULT 0,
  `viewCount` int NULL DEFAULT 0,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `photographerId`(`photographerId` ASC) USING BTREE,
  INDEX `userId`(`userId` ASC) USING BTREE,
  CONSTRAINT `portfolios_ibfk_107` FOREIGN KEY (`photographerId`) REFERENCES `photographers` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `portfolios_ibfk_108` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of portfolios
-- ----------------------------

-- ----------------------------
-- Table structure for reports
-- ----------------------------
DROP TABLE IF EXISTS `reports`;
CREATE TABLE `reports`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `reporterId` int NOT NULL,
  `targetType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'portfolio',
  `targetId` int NOT NULL,
  `reason` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `evidenceImages` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'pending',
  `handleResult` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `handledAt` datetime NULL DEFAULT NULL,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of reports
-- ----------------------------

-- ----------------------------
-- Table structure for reviews
-- ----------------------------
DROP TABLE IF EXISTS `reviews`;
CREATE TABLE `reviews`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `orderId` int NOT NULL,
  `buyerId` int NOT NULL,
  `photographerId` int NOT NULL,
  `qualityScore` float NULL DEFAULT 5,
  `serviceScore` float NULL DEFAULT 5,
  `timeScore` float NULL DEFAULT 5,
  `totalScore` float NULL DEFAULT 5,
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `images` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `isAnonymous` tinyint NULL DEFAULT 0,
  `reply` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `replyAt` datetime NULL DEFAULT NULL,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `orderId`(`orderId` ASC) USING BTREE,
  INDEX `buyerId`(`buyerId` ASC) USING BTREE,
  CONSTRAINT `reviews_ibfk_107` FOREIGN KEY (`orderId`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `reviews_ibfk_108` FOREIGN KEY (`buyerId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of reviews
-- ----------------------------

-- ----------------------------
-- Table structure for schedules
-- ----------------------------
DROP TABLE IF EXISTS `schedules`;
CREATE TABLE `schedules`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `photographerId` int NOT NULL,
  `date` date NOT NULL,
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'available',
  `note` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `schedules_photographer_id_date`(`photographerId` ASC, `date` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of schedules
-- ----------------------------

-- ----------------------------
-- Table structure for services
-- ----------------------------
DROP TABLE IF EXISTS `services`;
CREATE TABLE `services`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `photographerId` int NOT NULL,
  `userId` int NOT NULL,
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `category` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'portrait',
  `priceType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'fixed',
  `price` decimal(10, 2) NOT NULL,
  `includes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `addons` text CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL,
  `coverImage` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `minDuration` decimal(4, 1) NULL DEFAULT 1.0,
  `includeMakeup` tinyint NULL DEFAULT 0,
  `includeVenue` tinyint NULL DEFAULT 0,
  `retouchCount` int NULL DEFAULT 0,
  `rawCount` int NULL DEFAULT 0,
  `saleCount` int NULL DEFAULT 0,
  `status` tinyint NULL DEFAULT 1,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `photographerId`(`photographerId` ASC) USING BTREE,
  CONSTRAINT `services_ibfk_1` FOREIGN KEY (`photographerId`) REFERENCES `photographers` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of services
-- ----------------------------

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NOT NULL,
  `password` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT NULL,
  `nickname` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `avatar` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `gender` tinyint NULL DEFAULT 0,
  `currentRole` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'user',
  `realnameStatus` tinyint NULL DEFAULT 0,
  `realname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `idCard` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `status` tinyint NULL DEFAULT 1,
  `isAdmin` tinyint NULL DEFAULT 0,
  `inviterId` int NULL DEFAULT 0,
  `city` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `phone`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_2`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_3`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_4`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_5`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_6`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_7`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_8`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_9`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_10`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_11`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_12`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_13`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_14`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_15`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_16`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_17`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_18`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_19`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_20`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_21`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_22`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_23`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_24`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_25`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_26`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_27`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_28`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_29`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_30`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_31`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_32`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_33`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_34`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_35`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_36`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_37`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_38`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_39`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_40`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_41`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_42`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_43`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_44`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_45`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_46`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_47`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_48`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_49`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_50`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_51`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_52`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_53`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_54`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_55`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_56`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_57`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_58`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_59`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_60`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_61`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_62`(`phone` ASC) USING BTREE,
  UNIQUE INDEX `phone_63`(`phone` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 17 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users
-- ----------------------------
INSERT INTO `users` VALUES (1, '10000000000', '$2b$10$xTgcc1X00K5KXXEUFjN30u9zObQsiAf1fTAtZwjFekXiNsZ6sGL86', '超级管理员', '', 0, 'user', 2, '', '', 1, 1, 0, '', '2026-03-06 11:48:38', '2026-03-06 11:48:38');
INSERT INTO `users` VALUES (2, '13800001111', '$2b$10$Zjk/ucssNKWAPmwQ9l7NR.8dPOwim/Rvjjsp6mJtjIACYn30Yjzdm', '测试用户一', '', 0, 'user', 0, '', '', 1, 0, 0, '', '2026-03-06 13:28:29', '2026-03-06 13:28:29');
INSERT INTO `users` VALUES (3, '13800002222', '$2b$10$pU4DzrMTfP8tePE8lN/mDuv65zwn4pK8ZLnyfv8AGuYRGhyXguqSK', '测试用户二', '', 0, 'user', 0, '', '', 1, 0, 0, '', '2026-03-06 13:31:19', '2026-03-06 13:31:19');
INSERT INTO `users` VALUES (4, '13249709366', NULL, '用户9366', '', 0, 'user', 0, '', '', 1, 0, 0, '', '2026-03-06 14:44:45', '2026-03-06 14:44:45');
INSERT INTO `users` VALUES (5, '13800000001', '$2b$10$I0j4cbfnWNGkbhuCWY6Y/eDgMy9ioZrJhNblY8HY8t5QLru/429fy', 'testuser', '', 0, 'user', 0, '', '', 1, 0, 0, '', '2026-03-06 14:59:03', '2026-03-06 14:59:03');
INSERT INTO `users` VALUES (6, '13900001111', '$2b$10$ULGbp6PrAgNMgu5lZztEuuScmFd5HCmmVmouv39BspO8zCl76Oohq', '??????', '', 0, 'user', 0, '', '', 1, 0, 0, '', '2026-03-06 16:02:42', '2026-03-06 16:02:42');
INSERT INTO `users` VALUES (7, '13900002222', '$2b$10$Zjk/ucssNKWAPmwQ9l7NR.8dPOwim/Rvjjsp6mJtjIACYn30Yjzdm', '陈俊豪', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 16:02:42', '2026-03-06 16:02:42');
INSERT INTO `users` VALUES (8, '13800010001', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '林晓薇', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (9, '13800010003', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '张雅琴', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (10, '13800010004', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '王建国', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (11, '13800010005', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '李梦婷', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (12, '13800010006', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '赵宇轩', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (13, '13800010007', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '吴佳慧', 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (14, '13800010008', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '刘志远', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (15, '13800010009', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '徐晨曦', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');
INSERT INTO `users` VALUES (16, '13800010010', '$2b$10$cOoTVGBNRI/iKxW8V9GZaeosCQaPTLg0akJTotx/uryhVfPWFbd4a', '周雪莹', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&auto=format&fit=crop&q=80', 0, 'photographer', 0, '', '', 1, 0, 0, '', '2026-03-06 17:21:14', '2026-03-06 17:21:14');

-- ----------------------------
-- Table structure for withdrawals
-- ----------------------------
DROP TABLE IF EXISTS `withdrawals`;
CREATE TABLE `withdrawals`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `amount` decimal(10, 2) NOT NULL,
  `channel` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'alipay',
  `account` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `accountName` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT 'pending',
  `remark` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `rejectReason` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_bg_0900_as_cs NULL DEFAULT '',
  `processedAt` datetime NULL DEFAULT NULL,
  `createdAt` datetime NULL DEFAULT NULL,
  `updatedAt` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_bg_0900_as_cs ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of withdrawals
-- ----------------------------

SET FOREIGN_KEY_CHECKS = 1;
