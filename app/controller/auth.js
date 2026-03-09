"use strict";

const { Controller } = require("egg");
const bcrypt = require("bcryptjs");

class AuthController extends Controller {
  // 发送短信验证码（mock）
  async sendSms() {
    const { ctx } = this;
    const { phone } = ctx.request.body;
    if (!phone) ctx.throw(400, "手机号不能为空");
    // Mock：直接返回1234
    ctx.body = {
      code: 200,
      success: true,
      message: "验证码已发送",
      data: { code: "1234" },
    };
  }

  // 手机号+密码注册
  async register() {
    const { ctx, app } = this;
    const { phone, password, nickname, inviteCode } = ctx.request.body;
    if (!phone || !password) ctx.throw(400, "手机号和密码不能为空");

    const exists = await ctx.model.User.findOne({ where: { phone } });
    if (exists) ctx.throw(400, "手机号已注册");

    const hashed = bcrypt.hashSync(password, 10);

    // 查找邀请人
    let inviterId = 0;
    if (inviteCode) {
      const dist = await ctx.model.Distributor.findOne({
        where: { code: inviteCode },
      });
      if (dist) inviterId = dist.userId;
    }

    const user = await ctx.model.User.create({
      phone,
      password: hashed,
      nickname: nickname || `用户${phone.slice(-4)}`,
      inviterId,
    });

    // 自动创建账户
    await ctx.model.Account.create({ userId: user.id });

    // 更新邀请人统计
    if (inviterId) {
      await ctx.model.Distributor.increment("inviteCount", {
        where: { userId: inviterId },
      });
    }

    const token = app.jwt.sign(
      { id: user.id, phone: user.phone, isAdmin: user.isAdmin },
      app.config.jwt.secret,
      { expiresIn: "7d" },
    );

    ctx.body = {
      code: 200,
      success: true,
      message: "注册成功",
      data: { token, user: this._safeUser(user) },
    };
  }

  // 密码登录
  async login() {
    const { ctx, app } = this;
    const { phone, password } = ctx.request.body;
    if (!phone || !password) ctx.throw(400, "手机号和密码不能为空");

    const user = await ctx.model.User.findOne({ where: { phone } });
    if (!user) ctx.throw(400, "手机号未注册");
    if (user.status !== 1) ctx.throw(403, "账号已被封禁");

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) ctx.throw(400, "密码错误");

    const token = app.jwt.sign(
      { id: user.id, phone: user.phone, isAdmin: user.isAdmin },
      app.config.jwt.secret,
      { expiresIn: "7d" },
    );

    ctx.body = {
      code: 200,
      success: true,
      message: "登录成功",
      data: { token, user: this._safeUser(user) },
    };
  }

  // 验证码登录/注册
  async loginBySms() {
    const { ctx, app } = this;
    const { phone, smsCode, inviteCode } = ctx.request.body;
    if (!phone || !smsCode) ctx.throw(400, "手机号和验证码不能为空");
    // Mock验证
    if (smsCode !== "1234") ctx.throw(400, "验证码错误");

    let user = await ctx.model.User.findOne({ where: { phone } });
    if (!user) {
      let inviterId = 0;
      if (inviteCode) {
        const dist = await ctx.model.Distributor.findOne({
          where: { code: inviteCode },
        });
        if (dist) inviterId = dist.userId;
      }
      user = await ctx.model.User.create({
        phone,
        nickname: `用户${phone.slice(-4)}`,
        inviterId,
      });
      await ctx.model.Account.create({ userId: user.id });
      if (inviterId) {
        await ctx.model.Distributor.increment("inviteCount", {
          where: { userId: inviterId },
        });
      }
    }

    if (user.status !== 1) ctx.throw(403, "账号已被封禁");

    const token = app.jwt.sign(
      { id: user.id, phone: user.phone, isAdmin: user.isAdmin },
      app.config.jwt.secret,
      { expiresIn: "7d" },
    );

    ctx.body = {
      code: 200,
      success: true,
      message: "登录成功",
      data: { token, user: this._safeUser(user) },
    };
  }

  // 获取当前用户信息
  async profile() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const user = await ctx.model.User.findByPk(userId);
    if (!user) ctx.throw(404, "用户不存在");

    let photographerInfo = null;
    if (user.currentRole === "photographer") {
      photographerInfo = await ctx.model.Photographer.findOne({
        where: { userId },
      });
    }

    ctx.body = {
      code: 200,
      success: true,
      message: "ok",
      data: { ...this._safeUser(user), photographer: photographerInfo },
    };
  }

  // 修改个人信息
  async updateProfile() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { nickname, gender, city, avatar } = ctx.request.body;
    await ctx.model.User.update(
      { nickname, gender, city, avatar },
      { where: { id: userId } },
    );
    const user = await ctx.model.User.findByPk(userId);
    ctx.body = {
      code: 200,
      success: true,
      message: "更新成功",
      data: this._safeUser(user),
    };
  }

  // 切换角色
  async switchRole() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { role } = ctx.request.body;
    if (!["user", "photographer"].includes(role)) ctx.throw(400, "角色无效");
    await ctx.model.User.update(
      { currentRole: role },
      { where: { id: userId } },
    );
    ctx.body = {
      code: 200,
      success: true,
      message: "切换成功",
      data: { currentRole: role },
    };
  }

  // 提交实名认证
  async realname() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const { realname, idCard } = ctx.request.body;
    if (!realname || !idCard) ctx.throw(400, "姓名和身份证号不能为空");
    await ctx.model.User.update(
      { realname, idCard, realnameStatus: 2 },
      { where: { id: userId } },
    );
    ctx.body = {
      code: 200,
      success: true,
      message: "实名认证成功",
      data: null,
    };
  }

  // 上传头像
  async uploadAvatar() {
    const { ctx } = this;
    const userId = ctx.state.user.id;
    const file = ctx.request.files[0];
    if (!file) ctx.throw(400, "请上传头像图片");
    const url = await ctx.service.upload.saveFile(file, "avatar");
    await ctx.model.User.update({ avatar: url }, { where: { id: userId } });
    ctx.body = {
      code: 200,
      success: true,
      message: "头像上传成功",
      data: { url },
    };
  }

  _safeUser(user) {
    const u = user.toJSON ? user.toJSON() : { ...user };
    delete u.password;
    delete u.idCard;
    return u;
  }
}

module.exports = AuthController;
