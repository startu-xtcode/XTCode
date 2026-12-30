<div align="center">

<img src="assets/logo-sm.png" width="72" alt="XTcode">

# XTcode

**你说一句话，它像人一样操作电脑。**

AI 数字员工桌面客户端 · Windows / macOS / Linux · 免费试用

[![官网下载](https://img.shields.io/badge/官网下载-xtcode.startuai.com-8b6cf0?style=flat-square)](http://xtcode.startuai.com/)
[![最新版本](https://img.shields.io/badge/版本-v1.2.16-7c5cf0?style=flat-square)](http://xtcode.startuai.com/changelog.html)
[![平台](https://img.shields.io/badge/平台-Windows%20·%20macOS%20·%20Linux-2f2a4a?style=flat-square)](#下载)
[![许可](https://img.shields.io/badge/客户端-专有%20·%20官网开源-6b7280?style=flat-square)](LICENSE.md)

</div>

---

XTcode 是**数字员工**，不是聊天机器人。它直接控制你的电脑和浏览器：打开软件、填表、查资料、导数据、走审批。你只说目标，它自己拆步骤并执行——过程可见、随时可停。

<div align="center">

![XTcode 桌面界面](assets/ui-agent-code.png)

</div>

## 它能干什么

| 场景 | 你说 | 它做 |
|---|---|---|
| 📊 导数据 | 「把 12 月的表格数据导出来」 | 打开表格 → 筛选 → 导出 → 交付文件 |
| 📝 填表报审 | 「把这份报销单走完审批」 | 打开系统 → 填单 → 提交 → 跟进流程 |
| 🔎 查资料 | 「整理昨天的工作记录并列出今日待办」 | 翻页面 → 汇总 → 生成清单 |
| 🖥️ 跨系统搬运 | 「把这些订单录到 ERP 里」 | 逐条录入 → 校验 → 回报结果 |

**按岗位开箱即用**：行政、财税、运营、客服、法务、设计的数字员工在员工广场直接取用，每个岗位继承默认工具集，也可以自建员工。

**可控可回溯**：执行过程全程展示，关键参数向你确认，随时中断、失败重试，多件事并行只需要盯一块看板。

## 下载

<div align="center">

| 平台 | 链接 |
|---|---|
| 🪟 **Windows** | [官网下载 .exe](http://xtcode.startuai.com/) · v1.2.16 |
| 🍎 **macOS**（Apple Silicon / Intel） | [官网下载 .dmg](http://xtcode.startuai.com/) · v1.2.16 |
| 🐧 **Linux** | [官网下载 .AppImage](http://xtcode.startuai.com/) · v1.2.16 |
| 🌐 **网页版**（免安装） | [ai.startuai.com/pc](https://ai.startuai.com/pc/) |

</div>

> 安装包请只从官网获取。macOS 与 Linux 版本与 Windows 同账号同步，装好后在客户端确认授权即可登录。

**免费试用**：注册即可开始，按算力计费——对话按 token、生图按张、视频按秒，用多少买多少，不绑年费订阅。完整计费说明见[官网价格页](http://xtcode.startuai.com/#pricing)。

## 更新日志

桌面端每个版本的发布记录（新增能力、优化、修复）在 **[更新日志页](http://xtcode.startuai.com/changelog.html)** 自动同步——它直接读取官方更新服务器的版本清单，发新版这里就是最新的。

本仓库里附带这份日志页的开源实现（`changelog.html`），格式如下：

```text
v1.2.16 · 2026-12-28 · 正式版 · .exe / .dmg / .AppImage
- 全面接入钉钉、Discord、企业微信、WhatsApp、Slack、QQ 与通用 Webhook 机器人渠道
- 新增 4 套宠物主题与应用图标切换
- 浏览器扩展严格隔离个人标签页；修复新建会话失效模型自动回落
- 同步更新 1.2.16 远端运行时及 Web 远控 v4
```

## 与传统工具的区别

| | XTcode | 传统自动化 |
|---|---|---|
| 任务下达 | 说清目标即可，自动拆解步骤 | 每一步都要人配置 |
| 操作对象 | 直接控制电脑与浏览器，跨场景 | 单一软件，跨场景要人倒数据 |
| 工具集 | 按岗位继承，开箱即用 | 工具零散，每次重配 |
| 过程控制 | 执行可见、随时中断、失败重试 | 结果一次性生成，难回溯 |
| 获取门槛 | 注册免费试用，算力按需 | 年费订阅或定制开发 |

## 生态

XTcode 与星创图全系产品同一账号配合使用：

- **星创图 PC 工作台**（网页版）—— 获客、自动化流程与人设矩阵的总控台
- **矩阵分发桌面端** —— 多账号内容发布，私信与评论区统一接住
- **AI 星创图 · RPA**（Android）—— 手机上的自动化流程，无人值守跑
- **星创图虚拟机** —— 多开虚拟机，配合 RPA 批量执行

---

## 本仓库

本仓库开源的是 **XTcode 官网与下载页**（[xtcode.startuai.com](http://xtcode.startuai.com/) 就是它的线上实例），纯静态零依赖：

```bash
git clone https://github.com/startu-xtcode/XTCode.git
cd XTCode
node .dev-server.js     # http://localhost:8765，或 python -m http.server 8765
```

| 文件 | 说明 |
|---|---|
| `index.html` | 主页：Hero（下载入口 + 平台下拉）→ 多场景 → 最佳方式 → 三卡入口 → 对比表 → 套餐 → FAQ → CTA |
| `changelog.html` + `js/changelog.js` | 更新日志页：版本时间线，实时读取官方更新服务器清单 |
| `css/style.css` | 全部样式，紫色主题 token 收口在 `:root` 变量 |
| `js/main.js` | 平台智能识别（UA + WebGL 区分 Apple Silicon / Intel）、下拉、tab、FAQ、动效 |

想改成自己的产品页？三步：换文案（`index.html`）→ 换图（`assets/`，建议 2828×1798）→ 换配色（`:root` 里的 `--hero-blue` / `--cta-blue`）。

> 本仓库只开源网页。XTcode 客户端与平台接口不开源；页面内下载直链以混淆形式存放（`data-res`，XOR + Base64），防爬虫直采——克隆者可自行换回普通 `href`。

## 许可证

页面代码以 [MIT](LICENSE.md) 授权；XTcode 名称、Logo 与产品截图属公司资产，不在授权范围内。客户端下载请走[官网](http://xtcode.startuai.com/)。

<div align="center">

**[xtcode.startuai.com](http://xtcode.startuai.com/) — 立即免费试用**

</div>
