/* 1217 Pages Index — static data, search/filter, and screenshot demo player. No dependencies. */
(() => {
  'use strict';

  const IMG = 'assets/images/';
  const PROJECTS = [
    {
      slug: 'full', index: '01', category: 'auto', catLabel: '3D · 汽车', status: '已上线 · 最新', flag: 'NEW', featured: true,
      name: '完全版 · 车模展厅', subtitle: 'GARAGE 1217 · FULL STUDIO',
      url: 'https://deeps-touch.github.io/garage-1217-full/',
      desc: '12 辆车，全部保留完整面数。华境 S 的 18 项涂装、四门四窗、前盖尾门遮阳帘、六座座舱、试驾与 VR 原样保留；其余 11 辆可切七种场景，还能坐进原模型座舱环顾。',
      tags: ['12 辆车', '18 项涂装', '不减面', '开门 · 六座', '7 场景', '车内视角', '试驾'],
      cover: 'full-neon.webp', coverAlt: '完全版车模展厅：华境 S 群青回响涂装在霓虹夜景中',
      search: '完全版 车模 展厅 garage1217 full 华境 s 涂装 换漆 开门 车门 车窗 座位 座舱 驾驶 试驾 室内 场景 不减面 问界 小米 尊界 兰博基尼 迈巴赫 amg 保时捷',
      frames: [
        { img: 'full-home.webp', title: '华境 S · 绯红终章（默认入口）', text: '默认进入原版涂装研究室：白棚、绯红终章、完整光洁反射与六个默认视角。顶部多了「12 辆车型 切换」，原引擎、原车控、原画廊都保留。' },
        { img: 'full-livery.webp', title: '切换涂装 · 群青回响', text: '点底部涂装条切到「群青回响」，车漆和整车 UV 立即从红黑换成蓝青。18 项涂装（17 张整车 UV + 原厂漆 5 色）都在这条可横向滚动的底栏里。' },
        { img: 'full-door.webp', title: '四门四窗 · 真的能打开', text: '打开车控面板点「左前车门」，车门真的向外摆开，读数变为 1 / 4 门开启。四窗、前盖、尾门、遮阳帘、灯光、双闪、阅读灯和「六门全开」都在同一套面板。' },
        { img: 'full-neon.webp', title: '原引擎场景 · 霓虹棚下的群青回响', text: '点右侧霓虹场景，HDR 灯光、反光地面、车载反光都跟着变化。白棚、海滩、落日、外滩、霓虹、月夜、雾夜七种，是旧项目 1.4.1 原有预设。' },
        { img: 'full-m9-neon.webp', title: '全车厅 · 问界 M9 切到霓虹', text: '点顶部「12 辆车型」进入全车厅。除了华境 S 之外还有 11 辆原始完整尺寸车模：问界 M9 直接深链到霓虹场景，灯光与倒影和原项目同一套 world 场景。' },
        { img: 'full-cabin.webp', title: '其他车 · 坐进原模型座舱', text: '问界 M7 主驾机位：方向盘、双屏、橙色内饰都是原模型本身。其他车可切换主驾 / 副驾 / 二至三排（看车型）或座舱环见，拖动可自由环顾。它们没有驾驶或车门开合——那是华境 S 的专属。' },
        { img: 'live-s800.webp', title: '尊界 S800 · 原尺寸完整版', text: '506,106 面 · 21.92 MB，未做减面。与轻量图鉴同名车型的简化版相比，这一版保留原模型的完整几何与贴图，首屏只加载当前这一辆。' },
        { img: 'live-v800.webp', title: '尊界 V800 · 完整 MPV', text: '573,548 面 · 27.93 MB。全车厅支持前斜、正侧、后斜、俯视、自动环绕和切换七种场景，实时统计显示实测面数与材质数。' },
        { img: 'live-su7u.webp', title: '小米 SU7 Ultra · 原厂闪电涂装', text: '469,387 面 · 48.44 MB。黄色车漆和黑色闪电是原模型自带贴图，不是额外叠的痛车皮；可进主驾 / 副驾两个座位。' },
        { img: 'live-skynomad.webp', title: '小米 SkyNomad N90 · 83.79 MB 原模', text: '668,302 面，12 辆里源文件最大的一辆，提供主驾、副驾和二三排共 6 个机位。全尺寸加载较慢，但一块面都没有偷减。' },
        { img: 'live-lambo.webp', title: '兰博基尼 Aventador SV · 完整超跑', text: '211,767 面、15.11 MB。原模型是厘米缩放，仅在显示层做等比归一。原内饰合为单网格无法准确拆座椅，因此明确标成左右「座舱环见」。' },
        { img: 'live-maybach.webp', title: '梅赛德斯-迈巴赫 S 580 · 酒红双色', text: '293,331 面 · 17.16 MB。原模型前后排内饰同样是合并网格，提供前排 / 后排「环见」机位，不冒充精确落座。' },
        { img: 'live-w14.webp', title: '梅赛德斯-AMG W14 · F1 单座', text: '302,443 面 · 20.90 MB。单座 F1 赛车有独立驾驶席机位，能看到 Halo、方向盘、鼻锥与 PETRONAS 原厂字样。' },
        { img: 'live-gt3.webp', title: '保时捷 911 GT3 R · GT3 座舱', text: '489,304 面 · 40.10 MB。桶椅、方向盘、防滚架、赛车仪表均为原模型；白色车漆在浅色棚景里对比度偏低，仍保留原色未改。' },
        { img: 'full-yu7.webp', title: '小米 YU7 · 朝向已修正', text: '579,290 面 · 6.51 MB。修复了车头朝向，现在与展台标准前斜视角一致；该模型没有减面，内饰与轮组也完整保留。' },
        { img: 'full-m9.webp', title: '问界 M9 · 完整原厂漆面', text: '538,735 面 · 20.85 MB。全车厅的默认入口车型。M9 的 7 个场景、4 个座位和自由环顾都已在线上实测。' },
      ],
    },
    {
      slug: 'garage', index: '02', category: 'auto', catLabel: '3D · 汽车', status: '已上线', flag: '',
      name: 'GARAGE 1217 · 车库与赛道', subtitle: '主站 · 痛车设计实验室',
      url: 'https://deeps-touch.github.io/garage-1217/',
      desc: '六辆车的痛车选车台。华境 S 可进地下车库步行、坐进主驾，再开上 Monza 1998 赛道原型；还能切换通用侧面投影与自己的车身颜色。',
      tags: ['主站', '6 辆车', 'Monza 赛道', '地下车库', '痛车投影', '试驾'],
      cover: 'main-home.webp', coverAlt: 'GARAGE 1217 主站：深色选车台与华境 S 绯红终章',
      search: '主站 车库 赛道 garage1217 monza 1998 地下 步行 痛车 投影 选车 试驾 驾驶 赛车 华境 问界 小米 尊界',
      frames: [
        { img: 'main-home.webp', title: '主站首页 · 选车与痛车投影', text: '深色选车台，华境 S 当前涂装与 6 辆可选车型。右侧是系列涂装预览，主视觉可旋转，其他五辆可换通用投影和车色。' },
        { img: 'main-garage.webp', title: '地下车库 · 走动 / 上车', text: '点「进车库 · 走动」，走到车旁或直接坐进主驾；也可按 WASD 走动、Tab 换座。车库里停着华境 S 与问界 M9 展车。' },
        { img: 'main-drive.webp', title: 'Monza 1998 · 车道原型', text: '原型试驾：Monza 1998 近似中心线、跟车视角、码表、档位、转速和本圈计时。页面明示这是驾驶原型，不保证与实车赛道一致。' },
      ],
    },
    {
      slug: 'atlas', index: '03', category: 'auto', catLabel: '3D · 汽车', status: '已上线', flag: '',
      name: '车模图鉴 · 轻量原色版', subtitle: 'GARAGE 1217 · MODEL ATLAS',
      url: 'https://deeps-touch.github.io/garage-1217-atlas/',
      desc: '只读的 12 辆原色车模图鉴。只载当前一辆车、首屏约 3.67 MB，是主站首屏的约 1/6；有七种场景、正侧后斜棚拍、手机目录抽屉和 PNG 导出。',
      tags: ['12 辆车', '只读', '原色直出', '首屏 1 辆', '约 3.67 MB', '手机可用'],
      cover: 'atlas-home.webp', coverAlt: '轻量车模图鉴：左侧车辆目录、右侧米白棚中华境 S 原厂白漆',
      search: '图鉴 轻量 只读 车模 garage1217 atlas 小米 问界 尊界 原色 原始 首屏 手机 海报 性能',
      frames: [
        { img: 'atlas-home.webp', title: '轻量图鉴首页 · 华境 S 原厂白漆', text: '米白背景的浅色查看器，12 辆目录在左，模型在右。首屏只请求当前 1 个 GLB；这里华境 S 只显示原厂白漆，不加载痛车贴图。' },
        { img: 'atlas-su7.webp', title: '小米 SU7 Ultra · 原厂闪电涂装', text: '静默切换到这辆下载车，车身原厂闪电图案完整保留。没有换漆按钮、没有车门、没有驾驶：图鉴只做「选车 → 看车」。' },
        { img: 'atlas-m9.webp', title: '问界 M9 · 轻盈的实时 3D', text: '左下的颜色块只是说明「原厂车漆」色卡，不是可点的换色按钮。每辆车都有实际体积、三角面、贴图和来源信息。' },
        { img: 'atlas-skynomad.webp', title: '小米 SkyNomad N90 · 新下载车', text: '图鉴收录 6 辆新下载车 + 原主站 6 辆原色版，总 GLB 约 68.7 MB。适合轻量浏览与手机，也适合作为完全版之前的快速预览。' },
        { img: 'atlas-side.webp', title: '多角度与尺寸信息', text: '除了前斜、正侧、后斜、俯视，还有真正离线渲染的正侧与后斜棚拍图，可打开大图并下载 WebP。' },
        { img: 'atlas-mobile.webp', title: '手机 390×844 · 底部车型抽屉', text: '移动端目录收进底部按钮，小屏实测实时 3D 可用。完整版适合桌面大流量，手机看车优先推荐这个页面。' },
      ],
    },
    {
      slug: 'draft', index: '04', category: 'auto', catLabel: '3D · 汽车', status: '已上线', flag: '',
      name: '华境 S 涂装研究室 1.4.1', subtitle: '1216 原版 · 最初的作品',
      url: 'https://deeps-touch.github.io/car-livery-viewer/',
      desc: '最初完整的华境 S 痛车站：18 项涂装、车控、六座、试驾、VR 和 167 张光影档案。完全版就是把这套原引擎保留下来再扩容，两个入口都可以用。',
      tags: ['原版 1.4.1', '18 项涂装', '167 幅光影', '3 条短片', '原版入口'],
      cover: 'draft-home.webp', coverAlt: '华境 S 原版涂装研究室白棚中的绯红终章',
      search: '华境 祥子 涂装 研究室 原版 1.4.1 car livery viewer 车库 光影 档案 短片 vr 画廊 对比',
      frames: [
        { img: 'draft-home.webp', title: '原版白棚 · 绯红终章', text: '1216 项目的完整成品。和完全版是同一套引擎：换漆、车控、六座、试驾都可用，但没有 12 辆全车厅与新增场景。' },
        { img: 'draft-gallery.webp', title: '#gallery · 光影档案 167 幅', text: '原版图库包含场景大片、角色车贴、原厂与座舱、电影剧照、涂装侧视、历代存档，带三条 15 秒短片。' },
      ],
    },
    {
      slug: 'denza', index: '05', category: 'auto', catLabel: '3D · 汽车', status: '已上线', flag: '',
      name: '腾势 N8 · 黄昏街景 3D 漫游', subtitle: 'DENZA N8 · DUSK STREET',
      url: 'https://deeps-touch.github.io/denza-n8-3d-walk/',
      desc: '一辆腾势 N8 和整条黄昏街景装进浏览器。可以第一人称 WASD 在街区里走，也可以切到环绕视角看车、四机位复刻与街区小地图。',
      tags: ['腾势 N8', '第一人称漫游', '环绕鉴赏', '黄昏街景', '单文件 3D'],
      cover: 'denza-walk.webp', coverAlt: '腾势 N8 黄昏街景：第一人称漫游模式、街边店面与石板道路',
      search: '腾势 denza n8 黄昏 街景 3d 漫游 第一人称 行走 环绕 小地图 单文件 汽车',
      frames: [
        { img: 'denza-home.webp', title: '入口 · 三种玩法', text: '进入时是深色模糊街景 + 三个玩法介绍：第一人称漫游、环绕鉴赏、四机位复刻。点击按钮开始，不上传也不安装。' },
        { img: 'denza-walk.webp', title: '第一人称漫游 · 黄昏街区', text: '点「开始漫游」后用 WASD 走动、鼠标转向、Shift 疾跑、空格跳跃，右下角有街区小地图。整个街景与车是实时 WebGL 渲染。' },
        { img: 'denza-orbit.webp', title: '环绕鉴赏 · 看车身与细节', text: '切到「环绕视角」，可以旋转 / 平移 / 缩放、自动环绕，或直接选前 45°、正侧、后 45°、车顶俯视四个机位。' },
      ],
    },
    {
      slug: 'slicer', index: '06', category: 'tools', catLabel: '效率工具', status: '已上线', flag: '',
      name: 'VideoSlicer · 视频切片', subtitle: '浏览器本地切片 · 不上传',
      url: 'https://deeps-touch.github.io/videoslicer-web/',
      desc: '在浏览器里打开视频，按场景突变或固定时长切点，支持裁剪字幕、选比例、硬件 / 软件编码并一次导出全部切片。文件全程留在本机，不上传。',
      tags: ['WebCodecs', '本地处理', '场景检测', '裁切字幕', '批量导出'],
      cover: 'slicer-home.webp', coverAlt: 'VideoSlicer Web 界面：素材、切片预览、导出设置三栏',
      search: 'video slicer 视频 切片 裁剪 切点 场景检测 webcodecs 编码 字幕 批量 导出 工具 本地',
      frames: [
        { img: 'slicer-home.webp', title: '切片工作台 · 三栏布局', text: '左侧选择 / 拖入视频，中间是切片列表与预览，右侧设置算法、阈值、最短片段、编码方式、CRF 和输出比例。页面显示当前浏览器 WebCodecs 是否可用。' },
        { img: 'slicer-crop.webp', title: '「裁切」标签 · 去字幕', text: '切到裁切面板可填底部裁切像素去掉硬字幕，再选目标比例（16:9 / 9:16 / 4:3 / 1:1 / 原样）。演示时没有选择本地视频，显示的是空白工作台。' },
      ],
    },
    {
      slug: 'tasks', index: '07', category: 'tools', catLabel: '效率工具', status: '已上线', flag: '',
      name: '视频任务分配台 + 调休排班', subtitle: '两个本地工具 · 一个入口',
      url: 'https://deeps-touch.github.io/video-task-board/',
      desc: '一个入口装两款协作小工具：任务分配台按在手任务数轮流分配、记录进度；调休排班表像表格一样登记调休与预计加班，自动算结余，可导入导出备份。',
      tags: ['任务分配', '调休排班', '加班统计', '群表格', '导出 JSON / CSV', '本地保存'],
      cover: 'assign-demo.webp', coverAlt: '视频任务分配台：把奇境项目 72 到 81 序号分给成员，每人一张任务卡',
      search: '任务 分配台 调休 排班 加班 统计 视频 制作 群表格 群表格 备份 工具 本地 localStorage 协作 请假',
      frames: [
        { img: 'assign-demo.webp', title: '任务分配 · 示例项目已分给成员', text: '演示时在浏览器里输入示例项目「奇境」、序号 72–81，点「分配任务」后的真实结果。姓名已临时替换为「成员 A…」；你使用时数据只保存在自己的浏览器本地。' },
        { img: 'schedule-demo.webp', title: '调休排班 · 逐格登记与自动汇总', text: '按日期展开逐格填写调休、休假、预计加班，顶部汇总预计加班、消耗、结余与快照数；支持群表格、撤销、导出 JSON / CSV 与白底截图。' },
      ],
      note: '任务工具截图中的成员姓名已匿名化；分配结果与排班是演示时在本机浏览器生成的样例，不代表线上已有数据。',
    },
    {
      slug: 'sentence', index: '08', category: 'tools', catLabel: '效率工具', status: '已上线', flag: '',
      name: '口播文案断句工具', subtitle: '单行 8–22 字 · 离线可用',
      url: 'https://deeps-touch.github.io/sentence-breaker/',
      desc: '粘贴一段口播文案，一键断成适合逐行字幕的短句：官方全称整行保留，自动处理数字与括号。每行可以 Enter 拆分、Backspace 合并，或一键复制写回剪辑软件。',
      tags: ['口播', '字幕断句', '一键三连', '海豹 07 规则', '离线单页'],
      cover: 'sentence-result.webp', coverAlt: '口播文案断句工具：91 字原文切成 7 行结果',
      search: '口播 文案 断句 字幕 剪辑 文案 分割 海豹 07 规则 官方 全称 离线 工具 一秒 复制',
      frames: [
        { img: 'sentence-home.webp', title: '空白工作台 · 原文 / 断句结果', text: '上方切换规则与破折号处理方式，左侧粘原文，右侧出断句结果。底部说明规则：单行 8–22 字，在句号、分号、逗号等位置切，顿号、斜杠、加号不切。' },
        { img: 'sentence-result.webp', title: '实际示例 · 91 字断成 7 行', text: '填入一段电车口播示例并点「断句」，得到 7 行、84 字的真实结果，每行标注字数并可插入上一行、删除或继续手动调整。' },
      ],
    },
    {
      slug: 'xiaofeiyu', index: '09', category: 'archive', catLabel: '档案 · 社区', status: '已上线', flag: '',
      name: '小肥鱼档案馆', subtitle: 'XIAOFEIYU ARCHIVE · 蓝色大鲸鱼',
      url: 'https://deeps-touch.github.io/xiaofeiyu/',
      desc: '住在小服务器里的蓝色大鲸鱼，每天在群里记账、写日记、做日报、收表情包。公开版收录 53 天日记、211 份群日报、218 位群友档案和 628 张表情包，可搜索、可按日期翻。',
      tags: ['53 天日记', '211 份日报', '628 张表情包', 'DeepSeek', '每天自动更新'],
      cover: 'xiaofeiyu-home.webp', coverAlt: '小肥鱼档案馆首页：深蓝星空背景、蓝发鲸鱼角色与六项档案馆统计',
      search: '小肥鱼 档案馆 鲸鱼 蓝鱼 xiaofeiyu deepseek 日记 日报 表情包 群友 日历 群聊 赛博 记录 数据 bot 每日自动更新 archive',
      frames: [
        { img: 'xiaofeiyu-home.webp', title: '首页 · 小肥鱼档案馆', text: '深蓝星空主视觉与「每天自动更新」的档案馆。看最近一天、按日历翻、看群友榜，或者按顶部栏目去日报、表情包、群友、数据与关于。' },
        { img: 'xiaofeiyu-diary.webp', title: '日记 · 53 篇写给群聊的记录', text: '日记页按月份列出 53 篇本鱼日记，每张卡片有日期、标题、摘要与阅读入口。公开版本自带搜索，文字来自群日常与它自己的口吻。' },
        { img: 'xiaofeiyu-stickers.webp', title: '表情包 · 628 张表情库', text: '可搜索、按标签筛选的 628 张公开表情包，GIF 点开能动。页面说明这里是审核过的安全子集，真人照片不在此公开库。' },
      ],
    },
    {
      slug: 'jiangxi-kig', index: '10', category: 'archive', catLabel: '纪念 · 档案', status: '已上线', flag: '',
      name: '江西kig娃群喵 · 赛博墓碑', subtitle: 'IN MEMORIAM · QQ GROUP ARCHIVE',
      url: 'https://deeps-touch.github.io/jiangxi-kig-memorial/',
      desc: '一个陪了大家 1604 天的 QQ 群：群聊散了后，小肥鱼把最后 53 天的 29,858 条文字、125 位说过话的群友和每日日报留了下来。可读每日日报、看群友与话题，点亮只留在本机的蜡烛。',
      tags: ['群聊纪念', '29,858 条文字', '53 天日报', '数据可视化', '本机蜡烛', '长滚动档案'],
      cover: 'jiangxi-kig-home.webp', coverAlt: '江西kig娃群喵赛博墓碑首页：深色纪念页、群头像与蜡烛',
      search: '江西 kig 娃 群喵 赛博 墓碑 纪念 群聊 QQ 750989125 小肥鱼 档案 日报 蜡烛 回忆 群友 in memoriam 2022 2026',
      frames: [
        { img: 'jiangxi-kig-home.webp', title: '首页 · 群聊会散，记录不会', text: '深色纪念首页：2022.07.27 — 2026.12.17，1604 天、160 位成员。点一支蜡烛只会留在你的设备上；向下滚动是它的全部档案。' },
        { img: 'jiangxi-kig-last53.webp', title: '最后的 53 天 · 数据看得见', text: '29,858 条文字、125 位说过话的群友、2,841 条图片、288,407 个字。柱状图逐日展示群友的发言量，峰值 10.30 的 1,347 条。' },
        { img: 'jiangxi-kig-reports.webp', title: '每日群日报 · 2026.12.16', text: '左侧可以按日期选 52 份日报，右侧有当天小肥鱼的总结、聊了什么、群友说了什么、数字与话题词。原图归档只留在本地，这里是文字版。' },
      ],
      note: '这是一个公开纪念性档案，内容为真实群聊经审核后的摘要与统计；其中的群友昵称、聊天摘录来自该公开站本身。',
    },
    {"slug": "splat-atlas", "index": "11", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "浮光图册", "subtitle": "SPATIAL ATLAS", "url": "https://deeps-touch.github.io/splat-atlas/", "desc": "按地点和时间浏览高斯场景、全景与照片。在作品里转动视角，或切到地图寻找附近的拍摄点。", "tags": ["三维漫游", "空间地图", "照片"], "cover": "site-splat-atlas.webp", "coverAlt": "浮光图册网页截图", "search": "splat-atlas SPATIAL ATLAS", "frames": [{"img": "site-splat-atlas.webp", "title": "浮光图册", "text": "按地点和时间浏览高斯场景、全景与照片。在作品里转动视角，或切到地图寻找附近的拍摄点。"}]},
    {"slug": "cutbook-3dgs", "index": "12", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "从拍摄到高斯重建", "subtitle": "3DGS / FIELD GUIDE", "url": "https://deeps-touch.github.io/cutbook/3dgs/", "desc": "按手里的设备选择拍摄方法与重建提示词，带着示例完成从第一组照片到模型验收的流程。", "tags": ["新人指南", "3DGS", "提示词"], "cover": "site-cutbook-3dgs.webp", "coverAlt": "从拍摄到高斯重建网页截图", "search": "cutbook/3dgs 3DGS / FIELD GUIDE", "frames": [{"img": "site-cutbook-3dgs.webp", "title": "从拍摄到高斯重建", "text": "按手里的设备选择拍摄方法与重建提示词，带着示例完成从第一组照片到模型验收的流程。"}]},
    {"slug": "3DGS1224_Bird-Nest_v0.1", "index": "13", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "鸟巢 · 高斯场景", "subtitle": "BIRD NEST", "url": "https://deeps-touch.github.io/3DGS1224_Bird-Nest_v0.1/", "desc": "进入独立的 SuperSplat 查看器，拖动观察建筑，试着在远景与近处细节间切换。", "tags": ["3DGS", "SuperSplat"], "cover": "site-3DGS1224_Bird-Nest_v0.1.webp", "coverAlt": "鸟巢 · 高斯场景网页截图", "search": "3DGS1224_Bird-Nest_v0.1 BIRD NEST", "frames": [{"img": "site-3DGS1224_Bird-Nest_v0.1.webp", "title": "鸟巢 · 高斯场景", "text": "进入独立的 SuperSplat 查看器，拖动观察建筑，试着在远景与近处细节间切换。"}]},
    {"slug": "v1so-splat", "index": "14", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "丰川祥子 · 单头", "subtitle": "SAKIKO / V1sO", "url": "https://deeps-touch.github.io/v1so-splat/", "desc": "单独查看丰川祥子头壳的 V1sO 重建。等模型载入后，拉近镜头查看头发和轮廓。", "tags": ["高斯泼溅", "单头"], "cover": "site-v1so-splat.webp", "coverAlt": "丰川祥子 · 单头网页截图", "search": "v1so-splat SAKIKO / V1sO", "frames": [{"img": "site-v1so-splat.webp", "title": "丰川祥子 · 单头", "text": "单独查看丰川祥子头壳的 V1sO 重建。等模型载入后，拉近镜头查看头发和轮廓。"}]},
    {"slug": "3DGS-PLPro-A", "index": "15", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "武汉光谷科技会展中心", "subtitle": "PLPRO / A", "url": "https://deeps-touch.github.io/3DGS-PLPro-A/", "desc": "用于展示会展中心模型的 A 库。可在此选择本地模型，也可以参考站内的模型上传模板。", "tags": ["展馆", "查看器", "模板"], "cover": "site-3DGS-PLPro-A.webp", "coverAlt": "武汉光谷科技会展中心网页截图", "search": "3DGS-PLPro-A PLPRO / A", "frames": [{"img": "site-3DGS-PLPro-A.webp", "title": "武汉光谷科技会展中心", "text": "用于展示会展中心模型的 A 库。可在此选择本地模型，也可以参考站内的模型上传模板。"}]},
    {"slug": "3DGS-PLPro-B", "index": "16", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "PLPro · 备用模型库", "subtitle": "PLPRO / B", "url": "https://deeps-touch.github.io/3DGS-PLPro-B/", "desc": "与 A 库分开的备用展示空间，可用于预览其他高斯模型，保留独立分享入口。", "tags": ["3DGS", "预览"], "cover": "site-3DGS-PLPro-B.webp", "coverAlt": "PLPro · 备用模型库网页截图", "search": "3DGS-PLPro-B PLPRO / B", "frames": [{"img": "site-3DGS-PLPro-B.webp", "title": "PLPro · 备用模型库", "text": "与 A 库分开的备用展示空间，可用于预览其他高斯模型，保留独立分享入口。"}]},
    {"slug": "worldwalk-3d-map", "index": "17", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "地球仪与三维街景", "subtitle": "WORLD WALK", "url": "https://deeps-touch.github.io/worldwalk-3d-map/", "desc": "从城市地图深入到单个高斯场景。按制作步骤查看不同层级之间如何切换，以及移动端的取舍。", "tags": ["交互地图", "制作教程"], "cover": "site-worldwalk-3d-map.webp", "coverAlt": "地球仪与三维街景网页截图", "search": "worldwalk-3d-map WORLD WALK", "frames": [{"img": "site-worldwalk-3d-map.webp", "title": "地球仪与三维街景", "text": "从城市地图深入到单个高斯场景。按制作步骤查看不同层级之间如何切换，以及移动端的取舍。"}]},
    {"slug": "apriltag-print-pack", "index": "18", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "AprilTag 打印库", "subtitle": "APRILTAG / 36H11", "url": "https://deeps-touch.github.io/apriltag-print-pack/", "desc": "按编号挑选定位标记和校色板，选择 A3 或 A4、彩色或黑白，再下载需要打印的页面。", "tags": ["定位贴", "标定", "打印"], "cover": "site-apriltag-print-pack.webp", "coverAlt": "AprilTag 打印库网页截图", "search": "apriltag-print-pack APRILTAG / 36H11", "frames": [{"img": "site-apriltag-print-pack.webp", "title": "AprilTag 打印库", "text": "按编号挑选定位标记和校色板，选择 A3 或 A4、彩色或黑白，再下载需要打印的页面。"}]},
    {"slug": "pano-geotagger", "index": "19", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "全景打点台", "subtitle": "PANO GEOTAGGER", "url": "https://deeps-touch.github.io/pano-geotagger/", "desc": "在浏览器里为照片批量写入 GPS 坐标与 360° 全景信息，再把处理好的照片用于图册。", "tags": ["照片", "GPS", "360°"], "cover": "site-pano-geotagger.webp", "coverAlt": "全景打点台网页截图", "search": "pano-geotagger PANO GEOTAGGER", "frames": [{"img": "site-pano-geotagger.webp", "title": "全景打点台", "text": "在浏览器里为照片批量写入 GPS 坐标与 360° 全景信息，再把处理好的照片用于图册。"}]},
    {"slug": "cutbook", "index": "20", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "Cutbook · AI 视频制作手册", "subtitle": "CUTBOOK", "url": "https://deeps-touch.github.io/cutbook/", "desc": "查看提示词、脚本切片、配音和批量剪辑的制作经验。按任务查找适合复制使用的范例。", "tags": ["视频", "提示词", "创作指南"], "cover": "site-cutbook.webp", "coverAlt": "Cutbook · AI 视频制作手册网页截图", "search": "cutbook CUTBOOK", "frames": [{"img": "site-cutbook.webp", "title": "Cutbook · AI 视频制作手册", "text": "查看提示词、脚本切片、配音和批量剪辑的制作经验。按任务查找适合复制使用的范例。"}]},
    {"slug": "poster-studio", "index": "21", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "丰川祥子 · 分层海报", "subtitle": "POSTER STUDIO", "url": "https://deeps-touch.github.io/poster-studio/", "desc": "从单张原片出发，比较多套海报主题与版式，查看不同图层怎样组成最后的海报。", "tags": ["海报", "分层设计", "作品集"], "cover": "site-poster-studio.webp", "coverAlt": "丰川祥子 · 分层海报网页截图", "search": "poster-studio POSTER STUDIO", "frames": [{"img": "site-poster-studio.webp", "title": "丰川祥子 · 分层海报", "text": "从单张原片出发，比较多套海报主题与版式，查看不同图层怎样组成最后的海报。"}]},
    {"slug": "day-meter", "index": "22", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "日度 · 额度与开销", "subtitle": "DAY METER", "url": "https://deeps-touch.github.io/day-meter/", "desc": "在本机记录不同订阅的开销与额度。按日查看预算和使用进度，让每一项花费都能回看。", "tags": ["预算", "本地记录"], "cover": "site-day-meter.webp", "coverAlt": "日度 · 额度与开销网页截图", "search": "day-meter DAY METER", "frames": [{"img": "site-day-meter.webp", "title": "日度 · 额度与开销", "text": "在本机记录不同订阅的开销与额度。按日查看预算和使用进度，让每一项花费都能回看。"}]},
    {"slug": "office-seatmap", "index": "23", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "工位图鉴", "subtitle": "OFFICE SEATMAP", "url": "https://deeps-touch.github.io/office-seatmap/", "desc": "从座位图查找工位和同事。此处的演示截图已模糊处理，实际页面以最新名册为准。", "tags": ["工位", "办公"], "cover": "site-office-seatmap.webp", "coverAlt": "工位图鉴网页截图", "search": "office-seatmap OFFICE SEATMAP", "frames": [{"img": "site-office-seatmap.webp", "title": "工位图鉴", "text": "从座位图查找工位和同事。此处的演示截图已模糊处理，实际页面以最新名册为准。"}]}
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeFilter = 'all';
  let query = '';
  let toastTimer = 0;
  const toastEl = $('#toast');
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600); }

  // ---------- card grid ----------
  const grid = $('#grid');
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12 8 5.2Z" fill="currentColor"/></svg>';
  function cardHTML(p) {
    const tags = p.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('');
    return `<article class="card${p.featured ? ' is-feature' : ''}" id="card-${p.slug}" data-category="${p.category}" data-slug="${p.slug}">
      <button class="card-media" type="button" data-demo="${p.slug}" aria-label="打开${escapeHTML(p.name)}的截图演示，共 ${p.frames.length} 张">
        <img src="${IMG}${p.cover}" alt="${escapeHTML(p.coverAlt)}" width="1440" height="900" loading="${p.featured ? 'eager' : 'lazy'}" decoding="async" ${p.featured ? 'fetchpriority="high"' : ''}>
        <span class="card-index">${p.index}</span>
        ${p.flag ? `<span class="card-flag">${escapeHTML(p.flag)}</span>` : ''}
        <span class="card-demo-cta" hidden>截图演示 · ${p.frames.length} 张 <span aria-hidden="true">▣</span></span>
      </button>
      <div class="card-body">
        <div class="card-top-meta"><span class="card-cat">${escapeHTML(p.subtitle)}</span><span class="card-status"><i></i>${escapeHTML(p.status)}</span></div>
        <h3>${escapeHTML(p.name)}</h3>
        <p class="card-desc">${escapeHTML(p.desc)}</p>
        <div class="card-tags">${tags}</div>
        <div class="card-actions">
          <a class="open" href="${p.url}" target="_blank" rel="noopener" aria-label="打开${escapeHTML(p.name)}（新标签页）">打开页面 <span aria-hidden="true">↗</span></a>
          <button class="demo" type="button" data-demo="${p.slug}" aria-label="播放${escapeHTML(p.name)}的截图演示">${playIcon}演示</button>
        </div>
      </div>
    </article>`;
  }
  grid.innerHTML = PROJECTS.map(cardHTML).join('');
  // hover-only cover hint is fine on desktop; on touch it would sit over the screenshot permanently. Hide it there.
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) { document.querySelectorAll('.card-demo-cta').forEach(el => { el.hidden = true; }); } else { document.querySelectorAll('.card-demo-cta').forEach(el => { el.hidden = false; }); }

  const cardBySlug = (slug) => PROJECTS.find(p => p.slug === slug);

  // ---------- filter + search ----------
  const countLabel = $('#countLabel');
  const clearFiltersBtn = $('#clearFilters');
  const emptyState = $('#emptyState');
  const searchInput = $('#search');

  function applyFilters() {
    const q = query.trim().toLowerCase();
    let visible = 0;
    for (const p of PROJECTS) {
      const inCat = activeFilter === 'all' || p.category === activeFilter;
      const hay = `${p.name} ${p.subtitle} ${p.desc} ${p.tags.join(' ')} ${p.search}`.toLowerCase();
      const inQuery = !q || q.split(/\s+/).every(word => hay.includes(word));
      const show = inCat && inQuery;
      const el = document.getElementById(`card-${p.slug}`);
      el.classList.toggle('is-hidden', !show);
      if (show) visible++;
    }
    const filtering = activeFilter !== 'all' || q.length > 0;
    countLabel.textContent = filtering ? `筛选结果：${visible} / ${PROJECTS.length} 个页面` : `${PROJECTS.length} 个页面 · 全部已上线`;
    clearFiltersBtn.hidden = !filtering;
    emptyState.hidden = visible !== 0;
    grid.hidden = visible === 0;
    $$('.filter').forEach(btn => { const on = btn.dataset.filter === activeFilter; btn.classList.toggle('is-active', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  function clearFilters(silent) {
    query = ''; activeFilter = 'all'; if (searchInput.value) searchInput.value = ''; applyFilters();
    if (!silent) searchInput.focus({ preventScroll: true });
  }
  $$('.filter').forEach(btn => btn.addEventListener('click', () => { activeFilter = btn.dataset.filter; applyFilters(); }));
  searchInput.addEventListener('input', () => { query = searchInput.value; applyFilters(); });
  clearFiltersBtn.addEventListener('click', () => clearFilters(true));
  $('#emptyClear').addEventListener('click', () => clearFilters(true));
  searchInput.addEventListener('keydown', (e) => { if (e.key === 'Escape') { searchInput.value = ''; query = ''; applyFilters(); searchInput.blur(); } });

  // quick index board (desktop intro card)
  $$('.board-list button').forEach(btn => btn.addEventListener('click', () => {
    const slug = btn.dataset.jump; const card = document.getElementById(`card-${slug}`); if (!card) return;
    // ensure the card isn't filtered out by current search
    if (card.classList.contains('is-hidden')) { clearFilters(true); }
    card.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    const demoBtn = card.querySelector('.demo');
    if (demoBtn) setTimeout(() => demoBtn.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 450);
  }));

  // ---------- demo modal player ----------
  const modal = $('#demoModal');
  const demoImg = $('#demoImg');
  const demoTitle = $('#demoTitle');
  const demoKicker = $('#demoKicker');
  const demoCounter = $('#demoCounter');
  const demoFrameTitle = $('#demoFrameTitle');
  const demoFrameText = $('#demoFrameText');
  const demoNote = $('#demoNote');
  const demoOpen = $('#demoOpen');
  const demoThumbs = $('#demoThumbs');
  const demoProgress = $('#demoProgress');
  const demoPlay = $('#demoPlay');
  const demoPlayIcon = $('#demoPlayIcon');
  const demoPlayText = $('#demoPlayText');
  const playPanel = $('#demoPlay').parentElement; // not used but keeps refs clear
  void playPanel;

  let demo = { project: null, frame: 0, playing: false, elapsed: 0, raf: 0, lastTs: 0, openedFrom: null };
  const FRAME_MS = 4200;

  function currentFrames() { return demo.project ? demo.project.frames : []; }
  function renderThumbs() {
    const frames = currentFrames();
    demoThumbs.innerHTML = frames.map((f, i) => `<button class="thumb${i === demo.frame ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === demo.frame}" aria-label="第 ${i + 1} 张：${escapeHTML(f.title)}" data-frame="${i}"><img src="${IMG}${f.img}" alt="" loading="lazy" decoding="async"><span>${String(i + 1).padStart(2, '0')}</span></button>`).join('');
  }
  function showFrame(i, { keepPlaying = false } = {}) {
    const frames = currentFrames(); if (!frames.length) return;
    const n = frames.length; i = ((i % n) + n) % n; demo.frame = i;
    const f = frames[i];
    demoFrameTitle.textContent = f.title;
    demoFrameText.textContent = f.text;
    demoCounter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    demoImg.classList.remove('is-ready');
    const target = `${IMG}${f.img}`;
    // Set alt before src so screen readers never announce the previous shot.
    demoImg.alt = `${demo.project.name}截图：${f.title}`;
    const pre = new Image();
    pre.onload = () => { if (demo.project && currentFrames()[demo.frame].img === f.img) { demoImg.src = target; demoImg.classList.add('is-ready'); } };
    pre.onerror = () => { if (demo.project && currentFrames()[demo.frame].img === f.img) { demoImg.src = target; demoImg.classList.add('is-ready'); } };
    pre.src = target;
    $$('.thumb', demoThumbs).forEach((t, j) => { const on = j === i; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); if (on) { try { t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: prefersReducedMotion ? 'auto' : 'smooth' }); } catch (e) { /* no-op */ } } });
    if (!keepPlaying) { demo.elapsed = 0; }
    updateProgress();
  }
  function setPlaying(on) {
    if (on && prefersReducedMotion) { on = false; }
    demo.playing = on; demo.lastTs = performance.now();
    demoPlay.setAttribute('aria-pressed', on ? 'true' : 'false');
    demoPlay.setAttribute('aria-label', on ? '暂停自动播放' : '继续自动播放');
    demoPlayIcon.textContent = on ? 'Ⅱ' : '▶';
    demoPlayText.textContent = on ? '暂停' : '播放';
    if (on && !demo.raf) demo.raf = requestAnimationFrame(tick);
  }
  function updateProgress() { demoProgress.style.width = `${Math.max(0, Math.min(100, (demo.elapsed / FRAME_MS) * 100))}%`; }
  function tick(ts) {
    demo.raf = 0;
    if (!demo.project || !demo.playing || modal.hidden) return;
    // Pause while hovered over the image so visitors can read a frame / hover doesn't jump. Only when not keyboard focused? Keep simple: no hover-pause.
    const dt = Math.min(120, Math.max(0, ts - demo.lastTs)); demo.lastTs = ts; demo.elapsed += dt; updateProgress();
    if (demo.elapsed >= FRAME_MS) {
      demo.elapsed = 0;
      const n = currentFrames().length;
      if (demo.frame < n - 1) showFrame(demo.frame + 1, { keepPlaying: true });
      else { showFrame(0, { keepPlaying: true }); } // loop within the project
    }
    demo.raf = requestAnimationFrame(tick);
  }
  function resetPlaybackLoop() { if (demo.raf) cancelAnimationFrame(demo.raf); demo.raf = 0; demo.playing = false; demo.lastTs = 0; demo.elapsed = 0; }

  function openDemo(slug, frame = 0) {
    const p = cardBySlug(slug); if (!p) return;
    if (modal.hidden) demo.openedFrom = document.activeElement;
    demo.project = p; demo.frame = 0;
    demoKicker.textContent = `截图演示 · ${p.index} / ${String(p.frames.length).padStart(2, '0')} 张实拍`;
    demoTitle.textContent = p.name;
    demoNote.hidden = !p.note; if (p.note) demoNote.textContent = p.note;
    demoOpen.href = p.url;
    resetPlaybackLoop(); demoImg.classList.remove('is-ready'); demoImg.removeAttribute('src');
    modal.hidden = false; document.body.classList.add('modal-open');
    renderThumbs(); showFrame(frame);
    const panel = $('.modal-panel', modal); if (panel) panel.focus({ preventScroll: true });
    setPlaying(!prefersReducedMotion);
    if (prefersReducedMotion && demoPlay) { demoPlayText.textContent = '播放'; demoPlayIcon.textContent = '▶'; }
  }
  function closeDemo() {
    if (modal.hidden) return;
    resetPlaybackLoop(); modal.hidden = true; document.body.classList.remove('modal-open'); demo.project = null; demoImg.removeAttribute('src'); demoThumbs.innerHTML = '';
    if (demo.openedFrom && typeof demo.openedFrom.focus === 'function') { try { demo.openedFrom.focus({ preventScroll: true }); } catch (e) { /* no-op */ } }
  }
  function nextFrame(d = 1) { if (!demo.project) return; showFrame(demo.frame + d); if (demo.playing) { demo.elapsed = 0; } }
  function togglePlay() { if (!demo.project) return; if (!demo.playing && prefersReducedMotion) { toast('系统已开启“减少动态效果”，演示默认不自动播放'); return; } setPlaying(!demo.playing); }

  grid.addEventListener('click', (e) => { const btn = e.target.closest('[data-demo]'); if (!btn) return; const frame = btn.dataset.frame !== undefined ? Number(btn.dataset.frame) : 0; openDemo(btn.dataset.demo, frame); });
  $('#randomBtn').addEventListener('click', () => { const p = PROJECTS[Math.floor(Math.random() * PROJECTS.length)]; const frame = Math.floor(Math.random() * p.frames.length); openDemo(p.slug, frame); });
  $('#demoClose').addEventListener('click', closeDemo);
  $('.modal-backdrop', modal).addEventListener('click', closeDemo);
  $('#demoPrev').addEventListener('click', () => nextFrame(-1));
  $('#demoNext').addEventListener('click', () => nextFrame(1));
  demoPlay.addEventListener('click', togglePlay);
  demoThumbs.addEventListener('click', (e) => { const t = e.target.closest('[data-frame]'); if (!t) return; showFrame(Number(t.dataset.frame)); if (demo.playing) demo.elapsed = 0; });
  demoOpen.addEventListener('click', () => { /* normal new-tab navigation; leave modal open underneath so "back" returns here */ });
  // swipe on mobile
  let touchX = 0, touchY = 0, touchT = 0;
  const demoMedia = $('.demo-media', modal);
  demoMedia.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; touchX = t.clientX; touchY = t.clientY; touchT = Date.now(); }, { passive: true });
  demoMedia.addEventListener('touchend', (e) => { const t = e.changedTouches[0]; const dx = t.clientX - touchX, dy = t.clientY - touchY; if (Date.now() - touchT < 600 && Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.3) nextFrame(dx < 0 ? 1 : -1); }, { passive: true });

  // global keys
  document.addEventListener('keydown', (e) => {
    if (!modal.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeDemo(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); nextFrame(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); nextFrame(-1); }
      else if (e.key === ' ' || e.code === 'Space') { const tag = (e.target && e.target.tagName || '').toLowerCase(); if (tag !== 'button' && tag !== 'a') { e.preventDefault(); togglePlay(); } }
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const panel = $('.modal-panel', modal); if (!panel) return;
        const focusables = $$('button:not([disabled]), a[href], [tabindex="0"]', panel).filter(el => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    // "/" focuses search when not typing
    if (e.key === '/' && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); searchInput.focus(); searchInput.select(); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && demo.playing) { // pause timers while tab hidden, no elapsed jump
      demo.lastTs = 0; const was = true; demo.playing = false; setPlaying(false); demo._resume = was;
    } else if (!document.hidden && demo._resume && demo.project && !modal.hidden) { demo._resume = false; setPlaying(true); } });
  window.addEventListener('resize', () => { /* images are responsive via CSS; no layout math needed. */ });

  // expose a small read-only-ish contract for verification scripts
  window.__hub = {
    projects: PROJECTS,
    getState: () => ({ filter: activeFilter, query, visible: PROJECTS.filter(p => !document.getElementById('card-' + p.slug).classList.contains('is-hidden')).map(p => p.slug), modalOpen: !modal.hidden, project: demo.project && demo.project.slug, frame: demo.frame, playing: demo.playing, frameCount: currentFrames().length }),
    openDemo,
  };

  applyFilters();
})();
