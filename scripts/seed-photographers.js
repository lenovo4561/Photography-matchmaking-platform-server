/**
 * 初始化演示摄影师数据
 * 运行: node scripts/seed-photographers.js
 */
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

const DB_CONFIG = {
  host: "localhost",
  port: 3306,
  user: "root",
  password: "13249709366",
  database: "photo-match-platform",
  charset: "utf8mb4",
};

const PHOTOGRAPHERS = [
  {
    phone: "13800010001",
    nickname: "林晓薇",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&auto=format&fit=crop&q=80",
    styleTags: "人像写真,日系清新",
    avgScore: 4.9,
    orderCount: 386,
    bio: "专注日系清新人像写真，擅长捕捉自然光下的真实情感，让每张照片都充满温度。",
    coverImage:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop",
  },
  {
    phone: "13900002222",
    nickname: "陈俊豪",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&auto=format&fit=crop&q=80",
    styleTags: "婚礼跟拍,纪实温情",
    avgScore: 4.8,
    orderCount: 512,
    bio: "用镜头记录婚礼最真实的感动，10年婚礼摄影经验，每一个细节都不会错过。",
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010003",
    nickname: "张雅琴",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
    styleTags: "商业广告,时尚大片",
    avgScore: 4.9,
    orderCount: 274,
    bio: "合作品牌超100家，擅长时尚大片与商业广告摄影，画面精致有冲击力。",
    coverImage:
      "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010004",
    nickname: "王建国",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80",
    styleTags: "亲子家庭,温馨记录",
    avgScore: 4.7,
    orderCount: 198,
    bio: "专注亲子家庭摄影，让家庭的温暖与爱永远留在照片里。",
    coverImage:
      "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010005",
    nickname: "李梦婷",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=160&auto=format&fit=crop&q=80",
    styleTags: "旅拍纪实,人文风光",
    avgScore: 5.0,
    orderCount: 632,
    bio: "走遍30+国家，将旅途中最美的风景与故事定格，人文风光双修。",
    coverImage:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010006",
    nickname: "赵宇轩",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80",
    styleTags: "毕业写真,青春定格",
    avgScore: 4.8,
    orderCount: 341,
    bio: "专注毕业季写真，用镜头记录最美的青春时光，每年服务500+毕业生。",
    coverImage:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010007",
    nickname: "吴佳慧",
    avatar:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=160&auto=format&fit=crop&q=80",
    styleTags: "产品静物,光影艺术",
    avgScore: 4.9,
    orderCount: 457,
    bio: "擅长产品静物与美食摄影，精细的光影控制让产品画面更具质感与吸引力。",
    coverImage:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010008",
    nickname: "刘志远",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&auto=format&fit=crop&q=80",
    styleTags: "活动演出,现场抓拍",
    avgScore: 4.7,
    orderCount: 223,
    bio: "专注活动现场与演出摄影，快速连拍技术捕捉每个精彩瞬间，反应迅速不错过。",
    coverImage:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010009",
    nickname: "徐晨曦",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=160&auto=format&fit=crop&q=80",
    styleTags: "写真胶片,复古风格",
    avgScore: 4.8,
    orderCount: 389,
    bio: "胶片质感爱好者，擅长复古风格人像，每一张都像是从时光相册里翻出来的。",
    coverImage:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&auto=format&fit=crop",
  },
  {
    phone: "13800010010",
    nickname: "周雪莹",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&auto=format&fit=crop&q=80",
    styleTags: "儿童百天,成长记录",
    avgScore: 4.9,
    orderCount: 508,
    bio: "专业儿童摄影师，从百天到十八岁，用温柔的镜头记录每个成长节点。",
    coverImage:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&auto=format&fit=crop",
  },
];

async function main() {
  const conn = await mysql.createConnection(DB_CONFIG);
  console.log("✅ 数据库连接成功");

  const defaultPwd = await bcrypt.hash("123456", 10);

  for (const p of PHOTOGRAPHERS) {
    try {
      // 1. 检查用户是否已存在
      const [rows] = await conn.execute(
        "SELECT id FROM users WHERE phone = ?",
        [p.phone],
      );

      let userId;
      if (rows.length > 0) {
        // 已存在 → 只更新 nickname / avatar
        userId = rows[0].id;
        await conn.execute(
          "UPDATE users SET nickname = ?, avatar = ? WHERE id = ?",
          [p.nickname, p.avatar, userId],
        );
        console.log(`🔄 更新用户: ${p.nickname} (id=${userId})`);
      } else {
        // 不存在 → 插入新用户
        const [result] = await conn.execute(
          `INSERT INTO users (phone, password, nickname, avatar, currentRole, createdAt, updatedAt)
           VALUES (?, ?, ?, ?, 'photographer', NOW(), NOW())`,
          [p.phone, defaultPwd, p.nickname, p.avatar],
        );
        userId = result.insertId;
        console.log(`➕ 创建用户: ${p.nickname} (id=${userId})`);
      }

      // 2. 检查 photographer 记录是否已存在
      const [pRows] = await conn.execute(
        "SELECT id FROM photographers WHERE userId = ?",
        [userId],
      );

      if (pRows.length > 0) {
        // 更新摄影师信息
        await conn.execute(
          `UPDATE photographers SET styleTags = ?, avgScore = ?,
           orderCount = ?, bio = ?, coverImage = ?, updatedAt = NOW()
           WHERE userId = ?`,
          [p.styleTags, p.avgScore, p.orderCount, p.bio, p.coverImage, userId],
        );
        console.log(`   📷 更新摄影师资料: ${p.nickname}`);
      } else {
        // 插入摄影师记录
        await conn.execute(
          `INSERT INTO photographers (userId, realname, styleTags, avgScore, orderCount,
           bio, coverImage, certStatus, level, goodRate, reviewCount,
           portfolioCount, canVisit, canUrgent, status, createdAt, updatedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1, 98.5, 0, 0, 1, 1, 1, NOW(), NOW())`,
          [
            userId,
            p.nickname,
            p.styleTags,
            p.avgScore,
            p.orderCount,
            p.bio,
            p.coverImage,
          ],
        );
        console.log(`   📷 创建摄影师资料: ${p.nickname}`);
      }
    } catch (err) {
      console.error(`❌ 处理 ${p.nickname} 失败:`, err.message);
    }
  }

  console.log("\n🎉 全部完成！");
  await conn.end();
}

main().catch(console.error);
