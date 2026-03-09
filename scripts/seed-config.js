/**
 * 初始化 Banner 和 Category 数据（写入远程图片URL）
 * 运行: node scripts/seed-config.js
 */
const mysql = require("mysql2/promise");

const DB_CONFIG = {
  host: "localhost",
  port: 3306,
  user: "root",
  password: "13249709366",
  database: "photo-match-platform",
  charset: "utf8mb4",
};

// Banner 数据（使用 Unsplash 高质量远程图片）
const BANNERS = [
  {
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=750&auto=format&fit=crop&q=80",
    title: "婚礼跟拍 · 见证最美时刻",
    link: "",
    sort: 1,
    status: 1,
  },
  {
    image:
      "https://images.unsplash.com/photo-1554080353-a576cf803bda?w=750&auto=format&fit=crop&q=80",
    title: "专业写真 · 定格美好瞬间",
    link: "",
    sort: 2,
    status: 1,
  },
  {
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=750&auto=format&fit=crop&q=80",
    title: "商业拍摄 · 让产品更出彩",
    link: "",
    sort: 3,
    status: 1,
  },
];

// 分类数据（使用 Unsplash 主题远程图片）
const CATEGORIES = [
  {
    key: "portrait",
    label: "个人写真",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&auto=format&fit=crop&q=80",
    sort: 1,
    status: 1,
  },
  {
    key: "wedding",
    label: "婚礼跟拍",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=200&auto=format&fit=crop&q=80",
    sort: 2,
    status: 1,
  },
  {
    key: "commercial",
    label: "商业拍摄",
    image:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=200&auto=format&fit=crop&q=80",
    sort: 3,
    status: 1,
  },
  {
    key: "family",
    label: "亲子家庭",
    image:
      "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=200&auto=format&fit=crop&q=80",
    sort: 4,
    status: 1,
  },
  {
    key: "graduation",
    label: "毕业照",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200&auto=format&fit=crop&q=80",
    sort: 5,
    status: 1,
  },
  {
    key: "travel",
    label: "旅拍",
    image:
      "https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?w=200&auto=format&fit=crop&q=80",
    sort: 6,
    status: 1,
  },
  {
    key: "event",
    label: "活动会议",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200&auto=format&fit=crop&q=80",
    sort: 7,
    status: 1,
  },
  {
    key: "product",
    label: "产品拍摄",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80",
    sort: 8,
    status: 1,
  },
];

async function seed() {
  const conn = await mysql.createConnection(DB_CONFIG);
  console.log("✅ 数据库连接成功");

  try {
    // 创建 banners 表（如果不存在）
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS \`banners\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`image\` varchar(500) NOT NULL,
        \`title\` varchar(100) DEFAULT '',
        \`link\` varchar(500) DEFAULT '',
        \`sort\` int DEFAULT 0,
        \`status\` tinyint DEFAULT 1,
        \`createdAt\` datetime DEFAULT CURRENT_TIMESTAMP,
        \`updatedAt\` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log("✅ banners 表已确认");

    // 创建 categories 表（如果不存在）
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS \`categories\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`key\` varchar(50) NOT NULL,
        \`label\` varchar(50) NOT NULL,
        \`image\` varchar(500) DEFAULT '',
        \`sort\` int DEFAULT 0,
        \`status\` tinyint DEFAULT 1,
        \`createdAt\` datetime DEFAULT CURRENT_TIMESTAMP,
        \`updatedAt\` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        UNIQUE KEY \`uk_key\` (\`key\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log("✅ categories 表已确认");

    // 插入 Banner 数据（UPSERT：有则更新image/title，无则插入）
    for (const b of BANNERS) {
      const [rows] = await conn.execute(
        "SELECT id FROM banners WHERE title = ?",
        [b.title],
      );
      if (rows.length > 0) {
        await conn.execute(
          "UPDATE banners SET image=?, link=?, sort=?, status=? WHERE title=?",
          [b.image, b.link, b.sort, b.status, b.title],
        );
        console.log(`  ✏️  Banner 更新: ${b.title}`);
      } else {
        await conn.execute(
          "INSERT INTO banners (image, title, link, sort, status) VALUES (?, ?, ?, ?, ?)",
          [b.image, b.title, b.link, b.sort, b.status],
        );
        console.log(`  ➕  Banner 插入: ${b.title}`);
      }
    }

    // 插入 Category 数据（UPSERT by key）
    for (const c of CATEGORIES) {
      const [rows] = await conn.execute(
        "SELECT id FROM categories WHERE `key` = ?",
        [c.key],
      );
      if (rows.length > 0) {
        await conn.execute(
          "UPDATE categories SET label=?, image=?, sort=?, status=? WHERE `key`=?",
          [c.label, c.image, c.sort, c.status, c.key],
        );
        console.log(`  ✏️  Category 更新: ${c.key} (${c.label})`);
      } else {
        await conn.execute(
          "INSERT INTO categories (`key`, label, image, sort, status) VALUES (?, ?, ?, ?, ?)",
          [c.key, c.label, c.image, c.sort, c.status],
        );
        console.log(`  ➕  Category 插入: ${c.key} (${c.label})`);
      }
    }

    console.log("\n🎉 Banner 和 Category 数据初始化完成！");
  } catch (err) {
    console.error("❌ 初始化失败:", err.message);
    throw err;
  } finally {
    await conn.end();
  }
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
