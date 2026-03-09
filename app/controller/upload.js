"use strict";

const { Controller } = require("egg");

class UploadController extends Controller {
  async image() {
    const { ctx } = this;
    const file = ctx.request.files[0];
    if (!file) ctx.throw(400, "请上传图片");
    const url = await ctx.service.upload.saveFile(file, "images");
    ctx.body = { code: 200, success: true, message: "上传成功", data: { url } };
  }

  async video() {
    const { ctx } = this;
    const file = ctx.request.files[0];
    if (!file) ctx.throw(400, "请上传视频");
    const url = await ctx.service.upload.saveFile(file, "videos");
    ctx.body = { code: 200, success: true, message: "上传成功", data: { url } };
  }
}

module.exports = UploadController;
