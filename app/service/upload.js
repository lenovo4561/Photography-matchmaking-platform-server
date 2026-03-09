"use strict";

const { Service } = require("egg");
const path = require("path");
const fs = require("fs");

class UploadService extends Service {
  /**
   * 保存上传文件到 public 目录，返回访问URL
   */
  async saveFile(file, dir = "uploads") {
    const { app } = this;
    const uploadDir = path.join(app.baseDir, `app/public/${dir}`);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const ext = path.extname(file.filename) || ".jpg";
    const filename = `${Date.now()}_${Math.floor(Math.random() * 10000)}${ext}`;
    const destPath = path.join(uploadDir, filename);

    fs.copyFileSync(file.filepath, destPath);
    // 清理临时文件
    fs.unlinkSync(file.filepath);

    return `/public/${dir}/${filename}`;
  }
}

module.exports = UploadService;
