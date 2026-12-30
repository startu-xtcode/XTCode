# XTcode 官网下载页

XTcode ——「你说一句话，它像人一样操作电脑」的 AI 数字员工桌面客户端——的**产品官网 / 下载落地页**。纯静态单页，零依赖、零构建，克隆即跑。

> **本仓库只开源官网页面。** XTcode 客户端与平台接口**不开源**，仓库内不含任何客户端代码。

![XTcode 桌面界面](assets/ui-agent-code.png)

## 这是什么

这是一个可以直接访问的产品官网，也是一个可以拿来抄的**静态产品站模板**：

- **给用户**：了解 XTcode 是什么、看真实界面截图、下载 Windows / macOS / Linux 安装包、查看套餐价格与常见问题、阅读桌面端更新日志
- **给开发者 / 二开者**：一份不带任何框架的完整落地页实现——BEM 命名、CSS 变量设计 token、原生 JS 交互、滚动动效，直接改文案换图就能变成你自己的产品页

## 页面结构

| 页面 | 说明 |
|---|---|
| `index.html` | 主页：Hero（下载入口 + 平台下拉）→ 多场景 tab → 最佳方式 → 三卡入口 → 对比表 → 套餐价格 → FAQ → CTA → 页脚 |
| `changelog.html` | 更新日志独立页：版本时间线，自动从更新服务器拉取版本号与更新说明 |
| `css/style.css` | 全部样式，设计 token 收口在 `:root` 变量里 |
| `js/main.js` | 交互与动效：平台检测、下拉、tab、FAQ、入场动效 |
| `js/changelog.js` | 更新日志页的数据拉取与时间线渲染 |

## 快速开始

```bash
# 任意静态服务器指向本目录即可，例如：
node .dev-server.js     # 内置零依赖静态服务器，http://localhost:8765
# 或
python -m http.server 8765
```

无需安装依赖，无需构建。

## 特性

- **零依赖**：不依赖任何框架、构建工具、CDN 字体；HTML + CSS + 原生 JS
- **响应式**：桌面 / 平板 / 手机三档断点，移动端有完整交互（汉堡菜单、竖排布局）
- **平台智能识别**：主下载按钮根据 UA + WebGL 信息自动给出 Windows / macOS (Apple Silicon / Intel) 对应安装包
- **动态更新日志**：`changelog.html` 从 electron-updater manifest 接口拉取真实版本与更新说明，发布新版本页面自动更新
- **可访问性**：语义化标签、ARIA 状态、键盘可操作、`prefers-reduced-motion` 下关闭动效
- **SEO**：Schema.org SoftwareApplication 结构化数据、Open Graph 标签

## 目录结构

```
XTcode-website/
├── index.html          # 主页
├── changelog.html      # 更新日志页
├── css/style.css       # 全部样式（含设计 token）
├── js/main.js          # 主页交互
├── js/changelog.js     # 更新日志数据渲染
├── assets/             # Logo 与产品截图
└── .dev-server.js      # 开发用静态服务器（可选）
```

## 二次开发

改成你自己的产品页只需要三步：

1. **换文案**：`index.html` 里所有中文文案直接改
2. **换图**：替换 `assets/` 下的截图（推荐 2828×1798，容器按此比例自适应）
3. **换配色**：`css/style.css` 顶部 `:root` 里的 `--hero-blue`（主色）、`--cta-blue`（CTA 色）两个变量改掉，全站换肤

### 关于链接加密的设计

页面内所有下载直链与外链**不以明文出现在 HTML 里**，而是以 `data-res` 属性存放混淆串，`js/main.js` 在运行时解码并回填 `href`：

- 目的：防止爬虫直接从页面源码批量采集安装包直链（客户端与接口不开源，直链属于产品资产）
- 实现：XOR + Base64，密钥在 `js/main.js` 的 `RES_KEY`，属于**防君子不防小人**的轻量混淆——真需要强保护请换服务端签发
- 生成新密文：用 `RES_KEY` 对目标 URL 逐字符 XOR 后 Base64 即可

> 这不是安全机制，只是抬高采集门槛。如果你克隆此模板做自己的产品页，可以直接把 `data-res` 换回普通 `href`。

## 部署

纯静态文件，任意能托管 HTML 的地方都可以：

- GitHub Pages：仓库设置里开启 Pages，根目录即可
- Nginx / Caddy：指向目录，配好 MIME 即可
- 对象存储 + CDN：直接上传

## 许可证

见 [LICENSE](LICENSE)。

---

**XTcode 客户端下载与产品信息**：请从官网渠道获取，本仓库不提供安装包。
