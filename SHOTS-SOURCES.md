# 截图来源、拍摄方式与重拍

全部公开演示图均来自 2026.12.19 对公开 Pages 的真实桌面 Chrome 抓拍（1440×900 视口，原始 PNG 在 `reports/raw/`，仅本地）；发布用的是 `site/assets/images/*.webp`（WebP quality 78，约 60–130 KB），来自这些原图。不来自设计稿、AI 生成或静态 mock。

## 按项目的抓拍方式

- **full-home / full-livery / full-door / full-neon**：`garage-1217-full` 首页；默认加载后拍绯红终章；点击 `.swatches` 中「群青回响」；打开车控点左前车门（截图时车门已打开）；关闭车控并复位、切场景到「霓虹」。用 `tools/capture-full.cjs`。
- **full-m9-neon / full-cabin / full-yu7 / full-m9 / full-m7**：全车厅深链 `#/cars?car=…&scene=…&seat=driver`；等完整 GLB 到齐后停自动环绕再拍。`full-yu7` 是修复朝向后的截图。
- **live-s800 … live-gt3**：全车厅每个车型直达 URL，真实 WebGL 加载完成后（`window.__fullState().stats` + 正确 carId）拍摄；`tools/capture-extra-live.cjs` 存原图与 `liveextra.json`。s800、v800、su7u、skynomad、lambo、maybach、w14、gt3 八辆；加上 full-m9、full-m7、full-yu7 = 11 辆下载车全覆盖。
- **main-home / main-garage / main-drive**：主站首页、`#/garage` 地下车库、`#/drive` Monza 原型。`tools/survey.cjs`、`tools/survey-more.cjs`。
- **atlas-home / atlas-su7 / atlas-m9 / atlas-skynomad / atlas-side**：图鉴首页及各车 URL；`atlas-mobile` 是先前真实 390×844 移动视口截图（原始宽 390，不是 1440 截屏）。
- **draft-home / draft-gallery**：旧版 `car-livery-viewer` 首页与 `#gallery`。
- **denza-home / denza-walk / denza-orbit**：`denza-n8-3d-walk` 入口、点「开始漫游」后的第一人称画面、点「环绕鉴赏」后的侧向环绕画面。初始加载约 20 秒，素材是 29 MB 单文件。
- **slicer-home / slicer-crop**：VideoSlicer 首页与点击「裁切」标签后的面板（没有提供本地视频，显示空工作台；不伪造处理结果）。
- **assign-demo / schedule-demo**：打开任务分配台与调休排班两个子页，页面内置的 14 个真实姓名仅在本地浏览器 DOM 里替换为「成员」，停止 timer 后截图；任务卡上的编号分配是演示时点一次「分配任务」后的真实结果，不写回线上（localStorage 只在本机此临时上下文）。
- **sentence-home / sentence-result**：打开断句工具；在输入框填入一段 91 字的合成电车口播示例，点「断句」得到 7 行 84 字的真实结果再拍。

## 重拍

`tools/` 下保留抓图脚本。需要 Playwright-core + 本机 Chrome。脚本默认访问 `https://deeps-touch.github.io/...`；截图输出到 `reports/raw/`。重拍后重新生成 WebP、复制到 `site/assets/images/`，检查 `app.js` 的 frames 引用。任务工具重拍时仍要先在浏览器 DOM 匿名化姓名，避免把真实成员姓名公开。

## 隐私

公开图片不包含任务工具的真实成员姓名。原始桌面截图只留在本地 `reports/raw/`，不提交到 Pages 仓库。若看到旧缓存带出旧图，强刷（Ctrl+F5）即可。


## 2026-12-19 追加：后补发现的两个档案页

- **xiaofeiyu-home / -diary / -stickers**：公开站首页、`diary.html` 日记列表、`stickers.html` 表情库。使用 `tools/survey-newpages.cjs` 与 `survey-newpages-more.cjs` 实拍。
- **jiangxi-kig-home / -last53 / -reports**：公开站首页、滚动到「02 53天」统计图、滚动到「03 日报」的默认日报。上述站点是真实群聊的公开纪念档案；截图沿用该公开展示内容，没有展示未公开的资料。

最终为 **10 个页面、42 张截图**。所有站点重新枚举时还发现 2 个 Pages（此前仅列表前十项没出现）：均已加入。
