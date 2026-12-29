# 1217 · Pages Index — 所有页面，一页直达

**在线：** https://deeps-touch.github.io/1217-pages/

## 2026.12.30 更新

索引收录 23 个独立站点和两个单独维护的子页面，共 25 个入口。导航站本身通过首页标志和仓库目录进入。保留原项目编号，最近更新的项目排在前面。

- [长尾山雀 · 头壳工坊](https://deeps-touch.github.io/longtail-tit/) 收录转台拍摄、模型查看、打印准备和实物对照。
- [浮光图册](https://deeps-touch.github.io/splat-atlas/) 增补空间地图、全景与工程资料，另收录 [AI 发布助手](https://deeps-touch.github.io/splat-atlas/publish/)。
- [Cutbook](https://deeps-touch.github.io/cutbook/) 更新 GPT 全流程和资源下载，[3DGS 现场手册](https://deeps-touch.github.io/cutbook/3dgs/) 增补案例与拍摄经验。
- [WorldWalk](https://deeps-touch.github.io/worldwalk-3d-map/) 置于快速索引首位，更新七张实拍演示和对应场景直达链接。目录合计 84 帧。小肥鱼档案馆替换过期统计与截图。AprilTag、分层海报、日度和两个 SuperSplat 查看器补充多帧实拍。
- 公开仓库快照包含 27 个仓库，其中 24 个启用 Pages。仅展示公开 API 返回的信息，离线时仍支持筛选和搜索。

### 增补作品

在 `app.js` 的 `PROJECTS` 末尾追加项目并分配新编号。沿用 `auto`、`scan`、`tools` 或 `archive` 分类，在 `recent` 数组中设置推荐顺序。总数、各分类计数、演示帧数与快速索引均根据数据生成。封面与实拍图放在 `assets/images/`，文件名区分大小写。

每张演示帧包含 `img`、`title`、`text`。可选的 `href` 会相对项目 `url` 解析，例如 `#map` 或 `guide.html`。没有独立链接时自动打开项目首页。截图来源见 [SHOTS-SOURCES.md](SHOTS-SOURCES.md)。

## 历史版本 · 12.27

已收录 22 个独立的外部 Pages 站点，以及 Cutbook 独立的 [3DGS 制作指南](https://deeps-touch.github.io/cutbook/3dgs/)。导航站自身通过页首标志和仓库目录进入。新增的 13 个入口都带页面截图，其中工位图已模糊处理。

[公开仓库目录](https://deeps-touch.github.io/1217-pages/#repositories) 每次打开时匿名请求 GitHub 公开 API，自动翻页，只展示 Deeps-Touch 名下的公开仓库。网络不可用时保留本次 24 个仓库的本地快照。可按名称、说明和编程语言搜索，可以筛选有页面或仅有源码的仓库。页面不需要令牌，也不会把令牌保存到仓库。

## 历史版本 · 12.19

最初的 10 个 GitHub Pages 聚在一个页面，按类别筛选、按功能搜索，每个页面都有**真实截图的演示播放器**与直达入口。

## 收录的 10 个页面

| # | 页面 | 链接 | 演示截图 |
|---|---|---|---:|
| 01 | 完全版 · 车模展厅（NEW） | https://deeps-touch.github.io/garage-1217-full/ | 16 |
| 02 | GARAGE 1217 · 车库与赛道（主站） | https://deeps-touch.github.io/garage-1217/ | 3 |
| 03 | 车模图鉴 · 轻量原色版 | https://deeps-touch.github.io/garage-1217-atlas/ | 6 |
| 04 | 华境 S 涂装研究室 1.4.1（原版） | https://deeps-touch.github.io/car-livery-viewer/ | 2 |
| 05 | 腾势 N8 · 黄昏街景 3D 漫游 | https://deeps-touch.github.io/denza-n8-3d-walk/ | 3 |
| 06 | VideoSlicer · 视频切片 | https://deeps-touch.github.io/videoslicer-web/ | 2 |
| 07 | 视频任务分配台 + 调休排班 | https://deeps-touch.github.io/video-task-board/ | 2 |
| 08 | 口播文案断句工具 | https://deeps-touch.github.io/sentence-breaker/ | 2 |
| 09 | 小肥鱼档案馆 | https://deeps-touch.github.io/xiaofeiyu/ | 3 |
| 10 | 江西kig娃群喵 · 赛博墓碑 | https://deeps-touch.github.io/jiangxi-kig-memorial/ | 3 |

合计 **42 张演示截图**。截图均为 2026.12 用真实桌面 Chrome 访问公开 Pages 后拍摄，没有用效果图替代。工具页的成员姓名在演示截图中匿名化为「成员」；任务分配 / 排班是演示时的样例，不是线上数据。

仓库里没有 Pages 的 `video-slicer`、`bili-downloader`、`AntCut-`、`xiaofeiyu-backup`（非 Pages 或私有），不列入导航。后补发现的两个公开档案页（09/10）是 2026-12-19 通过账号仓库列表再次核对后加入，共 10 个公开 Pages。

## 功能

- **全部页面卡片**：首张为跨两列的最新完全版推荐，其他 7 张等宽卡片（桌面 3 列、平板 2 列、手机 1 列）。每张有类别、上线状态、体积 / 数量等标签、简介、主按钮「打开页面 ↗」与「▶ 演示」。
- **搜索**：支持页面名、简介、功能关键词、标签；多关键字空格分隔取交集；按 `/` 聚焦搜索框，Esc 清空。
- **分类筛选**：全部 10 / 3D·汽车 5 / 效率工具 3 / 档案·纪念 2。搜索与分类可叠加，带结果数量提示与空状态「清除搜索与筛选」。
- **截图演示播放器**：点击封面或「演示」打开；真实页面截图按顺序自动播放（每张约 4.2 秒，可暂停、上一张 / 下一张、点缩略图跳转、循环）；每张附中文说明，写明画面在展示什么以及如何操作。底部「打开这个页面 ↗」直达真实站点。
- **键盘**：弹窗内 `←` `→` 翻页，空格播放 / 暂停，`Esc` 关闭；焦点被限制在对话框内，并在关闭后恢复到触发按钮。手机可左右滑动截图切换。
- **无障碍**：语义化 landmark、skip link、可见焦点、`aria-modal` / role tab、图片 alt、实时计数 `aria-live`；`prefers-reduced-motion` 时会禁用自动轮播和过渡。
- **零依赖静态站**：纯 HTML/CSS/JS，无框架、无外部 CDN、无运行时字体请求（自托管 Barlow Condensed 3 个 woff2 子集，约 63 KB）。全部截图 WebP 自托管。

## 文件

```
site/               发布根目录（将要放到 Pages 仓库根）
  index.html         语义化页面结构
  style.css          全站样式与响应式
  app.js             8 个项目、42 张截图数据 + 搜索/筛选 + 演示播放器
  assets/images/    42 张演示 WebP（约 3 MB）
  assets/fonts/     Barlow Condensed 600/700/800 latin woff2
  assets/favicon.svg
reports/             测试截图、浏览器原始抓图（只保留本地，不上线）
tools/               Playwright 抓图/验证脚本（验证机本地用，不上线）
SHOTS-SOURCES.md    每张截图的来源与重拍方式
```

## 本地与部署

这是纯静态站，任何静态服务器都能开。开发时在 `site/` 里 `python -m http.server 7350`，访问 http://127.0.0.1:7350/ 。上线到独立仓库 `1217-pages` 的 `main` 根目录，`.nojekyll` 关闭 Jekyll，Pages 旧式从 `/` 发布。

## 验证（本地 Chrome）

- 桌面 1440×980：8 张卡片默认都可见；tools 筛选 = 3 个、叠加搜索「视频」= 2 个；无结果时显示空状态且清除后恢复 8 个；`/` 聚焦搜索；0 控制台错误 / 0 失败请求。
- 全部 10 个演示、42 张帧逐一点击：每张图 `naturalWidth > 0`，缩略图数 = 数据帧数，0 错误、0 HTTP ≥400。
- 播放器：打开默认自动播放；下一张、键盘 →、最后一张回环到第一张、暂停、Esc 关闭并恢复滚动都正常；随机演示正常。
- 移动 390×844：`innerWidth = documentElement.scrollWidth = 390`，无横向溢出；卡片单列、演示面板为底部抽屉且无需横向滚动；触屏隐藏了桌面 hover 提示，防止遮住截图。
- 10 个项目链接均为各自公开 Pages 地址、`target=_blank`、带 `rel=noopener`。

## 更新一个页面或加新项目

改 `site/app.js` 里的 `PROJECTS` 数组：`slug,index,category,catLabel,status,name,subtitle,url,desc,tags,cover,frames,search`；`frames` 每项 `{img,title,text}`。截图放 `site/assets/images/`，建议 1440×900 WebP 质量 78（约 60–130 KB）。刷新后全部页面/计数/演示自动跟随数据。

## 截图来源与隐私

工具截图里任务分配台、调休排班的真实姓名只在浏览器 DOM 中被替换为「成员」，截图内不再包含真实姓名；各项目的线上页面没有修改。截图是 2026.12.19 的真实版本状态，以后项目更新后可重拍。没有收录私有仓库或不上 Pages 的命令行工具。

仅个人 / 作品索引使用；各页面所含车型、角色、字体与素材权利归各自权利人。

## 已部署记录（2026-12-19）

- 仓库：https://github.com/Deeps-Touch/1217-pages （public，main）。Pages legacy 从 main 根目录发布，内置 `.nojekyll`，状态 `built`。
- 哈希：站点首部署为 `1217-pages` commit `e8577906`；完整文件可在仓库 `app.js`、`style.css`、`assets/images/` 查看。正文 42 张截图 × 10 页。
- 线上测试：`HUB_URL=https://deeps-touch.github.io/1217-pages/` 的 Playwright 桌面 / 手机测试通过，42 张演示图全部加载、筛选 / 搜索 / 空态 / 键盘 / 回环 / 关闭恢复均可；0 console error、0 HTTP ≥ 400。
- 本次抓拍与测试过程中修正了截图隐私问题：公开图里的任务台 / 排班人员名已用「成员」匿名化，未提交原始含姓名图片。`reports/` 的抓拍原始 PNG 和工具脚本不上线。

## 最终核对（2026-12-19 04:16）

- 再次通过 GitHub 账号仓库列表核对，发现此前只读取第一页而漏列的两个公开 Pages：`xiaofeiyu`（小肥鱼档案馆）、`jiangxi-kig-memorial`（江西kig娃群喵 · 赛博墓碑）。已补入 09、10 两张卡片、各 3 张真实截图与「档案 · 纪念」筛选，最终 **10 个公开 Pages / 42 张截图**。
- 10 个仓库里带 Pages 的都已收录；剩下 5 个仓库为 private 或没有 Pages（`video-slicer`、`bili-downloader`、`xiaofeiyu-backup`、`AntCut-`，以及无 Pages 的其它非公开项目）。
- 最终线上 `https://deeps-touch.github.io/1217-pages/`：10 个项目链接 200，42 张演示帧全加载；`档案·纪念` 筛选 = 2；搜「小肥鱼」= 2（xiaofeiyu、jiangxi-kig），搜「蜡烛」= 1（jiangxi-kig）；0 console errors；手机 390 宽无横向溢出。线上 `app.js` 含 10 条项目、42 个 `img:` 引用。
- 线上已验证 `garage-1217-full` 的深链 `#/cars?car=aito-m7&scene=studio&seat=driver` 首次加载直接进入座舱，且 YU7 修复版已生效（截图 full-yu7.png 为线上抓拍）。
- 观察到真实在线状态：任务分配站被当天的演示使用后若下次访问者浏览器有自己的 localStorage，不会看到本机演示的分配（各人浏览器独立）。公开截图的姓名匿名化仅用于演示展示，不修改他们的站点。
