/* 1217 Pages Index — static data, search/filter, and screenshot demo player. No dependencies. */
(() => {
  'use strict';

  const IMG = 'assets/images/';
  const PROJECTS = [
    {
      slug: 'full', index: '01', category: 'auto', catLabel: '3D · 汽车', status: '已上线', flag: '', featured: true,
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
      slug: 'xiaofeiyu', index: '09', category: 'archive', catLabel: '档案 · 社区', status: '已上线', flag: 'UPDATED',
      name: '小肥鱼档案馆', subtitle: 'XIAOFEIYU ARCHIVE · 蓝色大鲸鱼',
      url: 'https://deeps-touch.github.io/xiaofeiyu/',
      desc: '按日历读小肥鱼的日记与各群日报，在表情库里用关键词和标签找图，或从统计页回看群聊变化。',
      tags: ['每日更新', '日历', '群日报', '表情包'],
      cover: 'xiaofeiyu-home.webp', coverAlt: '小肥鱼档案馆的蓝色星空首页与日记、日报等六项统计',
      search: '小肥鱼 档案馆 鲸鱼 蓝鱼 xiaofeiyu deepseek 日记 日报 表情包 群友 日历 群聊 赛博 记录 数据 bot 每日自动更新 archive',
      frames: [
        {"img": "xiaofeiyu-home.webp", "title": "蓝色大鲸鱼的档案馆", "text": "从首页进入最近一天的记录，或打开日历，按月份回看日记和日报。"},
        {"img": "xiaofeiyu-calendar.webp", "title": "日历 · 按日期翻阅", "text": "选择某一天就能读当天的日记和群日报。也可以用右侧的月份列表跳转。", "href": "calendar.html"},
        {"img": "xiaofeiyu-stickers.webp", "title": "表情包 · 关键词与标签", "text": "按标签筛选公开表情，输入关键词搜索，或随机抽取一张。点开 GIF 可以播放动画。", "href": "stickers.html"},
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
    {"slug": "splat-atlas", "index": "11", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "浮光图册", "subtitle": "SPLAT ATLAS", "url": "https://deeps-touch.github.io/splat-atlas/", "desc": "在地图上找拍摄点，打开空中全景、实拍照片和高斯场景。可以对照同一作品的不同版本，查阅制作记录。", "tags": ["3DGS", "空间地图", "360° 全景", "三维模型", "工程资料"], "cover": "site-splat-atlas-lake.webp", "coverAlt": "浮光图册晴空与湖面全景中的云层倒影与沿岸栈道", "search": "splat-atlas GPS 高斯泼溅 航拍 南昌 699 电吉他 灼凉 河妖 头壳 全景 相片 Spatial Atlas",
      "frames": [
        {"img": "site-splat-atlas.webp", "title": "作品集 · 模型、全景与实拍", "text": "按类型或年份筛选，在有多个版本的作品中切换查看模型。头壳工坊和工程资料也有独立入口。", "href": "#gallery"},
        {"img": "site-splat-atlas-map.webp", "title": "空间地图 · 从位置找作品", "text": "缩放地图，在左侧选择作品，找到实拍位置。部分项目还标有航拍路线。", "href": "#map"},
        {"img": "site-splat-atlas-guitar.webp", "title": "699 电吉他 · 夜景全景", "text": "拖动画面环顾夜景，利用顶部选项在不同飞行高度和三维重建之间切换。", "href": "#work/guitar-pano20"},
        {"img": "site-splat-atlas-lake.webp", "title": "晴空与湖面 · 360° 环视", "text": "从湖心转向岸边，试试环绕和复位，或展开查看全景。", "href": "#work/p-20261206-160813"},
        {"img": "site-splat-atlas-docs.webp", "title": "工程资料 · 从实拍到打印", "text": "按项目读采集、建模和打印记录，比较各次改动的原因。", "href": "#docs"}
      ], "flag": "UPDATED"},
    {"slug": "cutbook-3dgs", "index": "12", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "3DGS 现场手册", "subtitle": "3DGS / FIELD GUIDE", "url": "https://deeps-touch.github.io/cutbook/3dgs/", "desc": "从第一圈照片开始学拍摄路线、尺度基准与重建验收。看实拍案例，再对照失败画面排查问题。", "tags": ["3DGS", "拍摄路线", "案例复盘", "提示词"], "cover": "site-cutbook-3dgs.webp", "coverAlt": "3DGS 现场手册的拍摄指南与南昌 699 电吉他航拍照片", "search": "cutbook-3dgs 高斯泼溅 现场手册 3dgs 制作教程 入门 摄影 重建 南昌 电吉他 火炬广场",
      "frames": [
        {"img": "site-cutbook-3dgs.webp", "title": "新人指南 · 第一次重建", "text": "从小场景开始，先看怎么走位、取景和检查覆盖，再选择适合设备的拍摄路线。"},
        {"img": "site-cutbook-3dgs-cases.webp", "title": "看成片，也看问题", "text": "在实拍案例里逐段查看容易出错的位置，对照问题说明和修复记录。", "href": "#cases"},
        {"img": "site-cutbook-3dgs-library.webp", "title": "拍摄与重建记录", "text": "检索需要的案例，按设备和场景筛选，查看重建提示词及制作经验。", "href": "#library"}
      ], "flag": "UPDATED"},
    {"slug": "3DGS1224_Bird-Nest_v0.1", "index": "13", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "鸟巢 · 高斯场景", "subtitle": "BIRD NEST", "url": "https://deeps-touch.github.io/3DGS1224_Bird-Nest_v0.1/", "desc": "在独立的 SuperSplat 查看器中浏览 Bird-Nest v0.1。用鼠标拖动环绕，双击要观察的位置，再缩放场景。", "tags": ["3DGS", "SuperSplat"], "cover": "site-3DGS1224_Bird-Nest_v0.1.webp", "coverAlt": "Bird-Nest 的 SuperSplat 场景与环绕控制说明", "search": "3DGS1224_Bird-Nest_v0.1 高斯泼溅 重建 Bird Nest 环绕",
      "frames": [
        {"img": "site-3DGS1224_Bird-Nest_v0.1.webp", "title": "Bird-Nest · 场景近景", "text": "设置焦点后，旋转或缩放来观察局部。"},
        {"img": "site-3DGS1224_Bird-Nest_v0.1-wide.webp", "title": "环绕模式 · 场景全貌", "text": "右下角可查看操作说明，切换浏览方式或重置视角。"}
      ]},
    {"slug": "v1so-splat", "index": "14", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "丰川祥子 · 单头", "subtitle": "SAKIKO / V1sO", "url": "https://deeps-touch.github.io/v1so-splat/", "desc": "在独立的 SuperSplat 查看器中旋转丰川祥子头壳，拉近镜头查看发丝和面部轮廓。", "tags": ["高斯泼溅", "3DGS", "SuperSplat"], "cover": "site-v1so-splat.webp", "coverAlt": "SuperSplat 查看器中的丰川祥子头壳近景", "search": "v1so-splat 拍摄 重建 头壳 V1sO WebGL 祥子 单头",
      "frames": [
        {"img": "site-v1so-splat.webp", "title": "头壳 · 近景", "text": "在环绕模式下拉近镜头，查看面部与头发的重建细节。"},
        {"img": "site-v1so-splat-wide.webp", "title": "整体轮廓", "text": "拉远镜头查看完整轮廓，使用重置相机回到起始位置。"}
      ]},
    {"slug": "3DGS-PLPro-A", "index": "15", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "武汉光谷科技会展中心", "subtitle": "PLPRO / A", "url": "https://deeps-touch.github.io/3DGS-PLPro-A/", "desc": "用于展示会展中心模型的 A 库。可在此选择本地模型，也可以参考站内的模型上传模板。", "tags": ["展馆", "查看器", "模板"], "cover": "site-3DGS-PLPro-A.webp", "coverAlt": "武汉光谷科技会展中心网页截图", "search": "3DGS-PLPro-A PLPRO / A", "frames": [{"img": "site-3DGS-PLPro-A.webp", "title": "武汉光谷科技会展中心", "text": "用于展示会展中心模型的 A 库。可在此选择本地模型，也可以参考站内的模型上传模板。"}]},
    {"slug": "3DGS-PLPro-B", "index": "16", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "PLPro · 备用模型库", "subtitle": "PLPRO / B", "url": "https://deeps-touch.github.io/3DGS-PLPro-B/", "desc": "与 A 库分开的备用展示空间，可用于预览其他高斯模型，保留独立分享入口。", "tags": ["3DGS", "预览"], "cover": "site-3DGS-PLPro-B.webp", "coverAlt": "PLPro · 备用模型库网页截图", "search": "3DGS-PLPro-B PLPRO / B", "frames": [{"img": "site-3DGS-PLPro-B.webp", "title": "PLPro · 备用模型库", "text": "与 A 库分开的备用展示空间，可用于预览其他高斯模型，保留独立分享入口。"}]},
    {"slug": "worldwalk-3d-map", "index": "17", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "WorldWalk 实景漫游", "subtitle": "WORLDWALK", "url": "https://deeps-touch.github.io/worldwalk-3d-map/", "desc": "从南昌天台的日落，到 699 电吉他的夜景。用地图选机位，切换 360° 全景、3D 高斯场景和三维模型。", "tags": ["实景地图", "360° 全景", "3DGS"], "cover": "site-worldwalk-3d-map.webp", "coverAlt": "WorldWalk 天台晚霞实拍全景，右上角是点位图，底部可切换场景", "search": "WorldWalk worldwalk-3d-map 地球仪 江西 南昌 699 电吉他 街景 航拍 GPS GLB 3DGS 制作指南 采集 全景 地图 漫游 浮光图册", "frames": [{"img": "site-worldwalk-3d-map.webp", "title": "天台晚霞 · 南昌", "text": "拖动实拍全景，沿天际线看落日。分享链接会保留当前朝向和缩放。", "href": "#overview"}, {"img": "site-worldwalk-3d-map-map.webp", "title": "地图上的拍摄点", "text": "地图上的照片标记来自原作 GPS。展开聚合点，在附近的机位之间切换。", "href": "#map/p-20250823-183423"}, {"img": "site-worldwalk-3d-map-night.webp", "title": "699 电吉他 · 夜航", "text": "从高空俯看发光的琴身，切换低空机位，比较同一地点的两种构图。", "href": "#scene/guitar-pano58"}, {"img": "site-worldwalk-3d-map-splat.webp", "title": "走进 3D 高斯场景", "text": "进入步行漫游，用键盘或触屏摇杆在广场里移动，抬头看巨型电吉他。", "href": "#scene/guitar-699"}, {"img": "site-worldwalk-3d-map-globe.webp", "title": "从地球定位到街区", "text": "从地球上的拍摄点向下探索，或切到三维城市，查看周边建筑体块。", "href": "#map/p-20250823-183423?mode=globe"}, {"img": "site-worldwalk-3d-map-library.webp", "title": "场景库 · 22 个视角", "text": "按地点、拍摄日期或素材类型查找画面，收藏想再看的机位。", "href": "#gallery"}, {"img": "site-worldwalk-3d-map-guide.webp", "title": "制作与采集指南", "text": "查看原版可行性分析、拍摄路线和导入工具，按步骤加入自己的素材。", "href": "guide.html"}]},
    {"slug": "apriltag-print-pack", "index": "18", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "AprilTag 打印库", "subtitle": "APRILTAG / 36H11", "url": "https://deeps-touch.github.io/apriltag-print-pack/", "desc": "按编号和纸张挑选标签、校色板，合并下载 PDF。打印后量出码区尺寸，在补偿页核算偏差。", "tags": ["定位贴", "校色板", "打印补偿"], "cover": "site-apriltag-print-pack.webp", "coverAlt": "AprilTag 打印库首页的标签与彩色色板示例", "search": "apriltag-print-pack 标定 36h11 A3 A4 彩色 黑白 PDF 打印机",
      "frames": [
        {"img": "site-apriltag-print-pack.webp", "title": "标签与校准板", "text": "选择 A3 或 A4 纸张，对照黑白码和彩色色板，按实际尺寸准备打印。"},
        {"img": "site-apriltag-print-pack-library.webp", "title": "打印库 · 按页挑选", "text": "按类型、用途或编号筛选，勾选需要的页面后下载 PDF 或 ZIP。", "href": "#library"},
        {"img": "site-apriltag-print-pack-guide.webp", "title": "使用说明 · 布点与验收", "text": "查看打印验收、标记布点、检测和色板采样的说明。", "href": "guide.html"},
        {"img": "site-apriltag-print-pack-scale.webp", "title": "打印补偿 · 实测偏差", "text": "测量打印后黑色码区的边长，填入实测值，计算比例和补偿后的尺寸。", "href": "compensation.html"}
      ]},
    {"slug": "pano-geotagger", "index": "19", "category": "scan", "catLabel": "实景 · 三维", "status": "公开页面", "name": "全景打点台", "subtitle": "PANO GEOTAGGER", "url": "https://deeps-touch.github.io/pano-geotagger/", "desc": "在浏览器里为照片批量写入 GPS 坐标与 360° 全景信息，再把处理好的照片用于图册。", "tags": ["照片", "GPS", "360°"], "cover": "site-pano-geotagger.webp", "coverAlt": "全景打点台网页截图", "search": "pano-geotagger PANO GEOTAGGER", "frames": [{"img": "site-pano-geotagger.webp", "title": "全景打点台", "text": "在浏览器里为照片批量写入 GPS 坐标与 360° 全景信息，再把处理好的照片用于图册。"}]},
    {"slug": "cutbook", "index": "20", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "Cutbook · AI 视频制作手册", "subtitle": "CUTBOOK", "url": "https://deeps-touch.github.io/cutbook/", "desc": "从项目模板开始，按 GPT 全流程手册完成文案切片、TTS 配音和批量剪辑。可下载读音表与验收清单。", "tags": ["GPT 全流程", "TTS", "ChatCut", "制作经验"], "cover": "site-cutbook.webp", "coverAlt": "Cutbook 提示词库的项目模板列表与可编辑参数", "search": "cutbook 脚本 断句 切片 视频 语音 配音 提示词 新人 指南 自动化 经验 读音表 资源 下载",
      "frames": [
        {"img": "site-cutbook.webp", "title": "按项目找提示词", "text": "切换项目模板，调整路径和制作要求，再复制提示词。", "href": "#prompt"},
        {"img": "site-cutbook-gpt.webp", "title": "GPT 全流程 · 分章阅读", "text": "按制作阶段查看文案切片、朗读纠错与成片验收要点，也可以复制学习提示词或下载 Markdown 文件。", "href": "#gpt"},
        {"img": "site-cutbook-files.webp", "title": "资源下载 · 样例与清单", "text": "下载切片样例、车型与单位读音表、验收清单等资料。", "href": "#files"}
      ], "flag": "UPDATED"},
    {"slug": "poster-studio", "index": "21", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "丰川祥子 · 分层海报", "subtitle": "POSTER STUDIO", "url": "https://deeps-touch.github.io/poster-studio/", "desc": "对照原片和 15 套海报方案，进入交互工作台，查看每一层的文字、人物和版式设置。", "tags": ["海报", "图层", "交互工作台"], "cover": "site-poster-studio.webp", "coverAlt": "Poster Studio 分层海报总览与方案统计", "search": "poster-studio 排版 作品集 设计 摄影 模板 丰川祥子 海报工作台",
      "frames": [
        {"img": "site-poster-studio.webp", "title": "总览 · 从一张原片到分层海报", "text": "浏览每套方案的预览和项目文件，选择一套进入工作台。"},
        {"img": "site-poster-studio-editor.webp", "title": "交互工作台 · 假面歌剧", "text": "在中间查看成稿，左侧切换图层，右侧查看所选图层的调整项。", "href": "studio/"}
      ]},
    {"slug": "day-meter", "index": "22", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "日度 · 开销与购车计划", "subtitle": "DAY METER", "url": "https://deeps-touch.github.io/day-meter/", "desc": "按日、月、年估算日常支出，查看订阅与额度。购车计划可以拆开计算车价、保险和后续用车预算。", "tags": ["日常开销", "订阅", "购车预算"], "cover": "site-day-meter.webp", "coverAlt": "日度的示例数据总览、费用分布和额度进度", "search": "day-meter 本地记录 生活 消费 费用 支出 余额",
      "frames": [
        {"img": "site-day-meter.webp", "title": "今日总览 · 示例数据", "text": "按当前时间估算今日累计开销，对比本月和全年预算，查看各项支出的比例。"},
        {"img": "site-day-meter-cost.webp", "title": "开销明细 · 示例数据", "text": "切换日、月、年，查看各项开销的预计范围。", "href": "#cost"},
        {"img": "site-day-meter-car.webp", "title": "购车计划 · 示例数据", "text": "查看一次性支出和计划日期，再估算第二年起的月均用车成本。", "href": "#car"}
      ]},
    {"slug": "office-seatmap", "index": "23", "category": "tools", "catLabel": "效率工具", "status": "公开页面", "name": "工位图鉴", "subtitle": "OFFICE SEATMAP", "url": "https://deeps-touch.github.io/office-seatmap/", "desc": "从座位图查找工位和同事。此处的演示截图已模糊处理，实际页面以最新名册为准。", "tags": ["工位", "办公"], "cover": "site-office-seatmap.webp", "coverAlt": "工位图鉴网页截图", "search": "office-seatmap OFFICE SEATMAP", "frames": [{"img": "site-office-seatmap.webp", "title": "工位图鉴", "text": "从座位图查找工位和同事。此处的演示截图已模糊处理，实际页面以最新名册为准。"}]},
    {"slug": "longtail-tit", "index": "24", "category": "scan", "catLabel": "实景 · 三维", "subtitle": "LONGTAIL TIT", "url": "https://deeps-touch.github.io/longtail-tit/", "status": "已上线", "flag": "NEW", "name": "长尾山雀 · 头壳工坊", "desc": "从转台实拍查看灼凉与河妖的头壳结构。试算拍摄参数，按头围选打印件，再和原件照片对照。", "tags": ["转台拍摄", "实物逆向", "三维打印", "试装"], "search": "longtail-tit 3DGS 3D打印 高斯 对比 头壳 后壳 Kigurumi 拍摄助手 试印 模型 零件", "coverAlt": "长尾山雀头壳工坊首页与灼凉后壳实拍图",
      "frames": [
        {"img": "site-longtail-tit.webp", "title": "作品库 · 灼凉后壳", "text": "从灼凉后壳进入四槽模型，或查看不同版本的高斯重建。"},
        {"img": "site-longtail-tit-shoot.webp", "title": "拍摄助手 · 估算转台参数", "text": "输入圈速、拍摄间隔和每组张数，查看转角覆盖、运动拖影与等效 ISO。", "href": "#capture"},
        {"img": "site-longtail-tit-print.webp", "title": "打印工作台 · 选择试件", "text": "按款式和零件切换预览，核对头围与五金尺寸，选择需要的打印件。", "href": "#workbench"},
        {"img": "site-longtail-tit-photos.webp", "title": "实物相册 · 对照原件", "text": "从外壳、内腔、定位环与五金的实拍细节回看构造。", "href": "#photos"},
        {"img": "site-longtail-tit-docs.webp", "title": "报告与提示词 · 查看试制过程", "text": "选择项目与章节阅读实测报告，查阅每次试制的修改记录。", "href": "#docs"}
      ], "cover": "site-longtail-tit.webp"},
    {"slug": "splat-atlas-publish", "index": "25", "category": "tools", "catLabel": "效率工具", "subtitle": "SPLAT ATLAS / PUBLISH KIT", "url": "https://deeps-touch.github.io/splat-atlas/publish/", "status": "已上线", "flag": "NEW", "name": "浮光图册 · AI 发布助手", "desc": "选择发布作品和配套资料，或只补工程文档。复制对应指令，查看版本比对、附件整理和上线验收步骤。", "tags": ["发布指南", "工程归档", "便携包"], "search": "splat-atlas-publish AI 提示词 3DGS 模型 版本 github 资料 下载 指令", "coverAlt": "浮光图册 AI 发布助手的发布范围与操作说明",
      "frames": [
        {"img": "site-splat-atlas-publish.webp", "title": "作品与资料 · 完整发布", "text": "查看如何核对项目、比对版本、发布附件并验收。复制短指令或下载便携包，执行时需另行授权。"},
        {"img": "site-splat-atlas-publish-records.webp", "title": "仅发布工程资料", "text": "选择工程或指定版本，单独整理文字资料，保留现有模型、视频和历史版本。", "href": "records.html"}
      ], "cover": "site-splat-atlas-publish.webp"}
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeFilter = 'all';
  let query = '';

  // ---------- card grid ----------
  const grid = $('#grid');
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12 8 5.2Z" fill="currentColor"/></svg>';
  // Keep the catalogue numbers stable when the featured projects change.
  const recent = [
    'worldwalk-3d-map', 'splat-atlas', 'longtail-tit', 'cutbook',
    'cutbook-3dgs', 'xiaofeiyu', 'splat-atlas-publish',
  ];
  const highlights = recent.map(slug => PROJECTS.find(p => p.slug === slug)).filter(Boolean);
  const ordered = highlights.concat(PROJECTS.filter(p => !recent.includes(p.slug)));
  const counts = {
    all: PROJECTS.length,
    shots: PROJECTS.reduce((sum, p) => sum + p.frames.length, 0),
  };
  for (const p of PROJECTS) counts[p.category] = (counts[p.category] || 0) + 1;
  $$('[data-count]').forEach(el => {
    el.textContent = String(counts[el.dataset.count] || 0).padStart(el.tagName === 'DD' ? 2 : 1, '0');
  });
  $$('[data-filter]').forEach(btn => { $('span', btn).textContent = counts[btn.dataset.filter]; });
  $('.board-list').innerHTML = highlights.map(p => `
    <button type="button" data-jump="${p.slug}">
      <span>${p.index}</span><b>${escapeHTML(p.name)}</b><i>${p.flag === 'NEW' ? '新增' : '更新'}</i>
    </button>`).join('');
  function cardHTML(p, position) {
    const flag = p.flag || (recent.includes(p.slug) ? 'UPDATED' : '');
    const tags = p.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('');
    return `<article class="card${p.featured ? ' is-feature' : ''}" id="card-${p.slug}" data-category="${p.category}" data-slug="${p.slug}">
      <button class="card-media" type="button" data-demo="${p.slug}" aria-label="打开${escapeHTML(p.name)}的截图演示，共 ${p.frames.length} 张">
        <img src="${IMG}${p.cover}" alt="${escapeHTML(p.coverAlt)}" width="1440" height="900" loading="${position < 3 ? 'eager' : 'lazy'}" decoding="async" ${position === 0 ? 'fetchpriority="high"' : ''}>
        <span class="card-index">${p.index}</span>
        ${flag ? `<span class="card-flag">${escapeHTML(flag)}</span>` : ''}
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
  grid.innerHTML = ordered.map(cardHTML).join('');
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
      const hay = `${p.name} ${p.subtitle} ${p.desc} ${p.tags.join(' ')} ${p.search} ${p.slug} ${p.frames.map(f => f.title).join(' ')}`.toLowerCase();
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
    $$('[data-filter]').forEach(btn => { const on = btn.dataset.filter === activeFilter; btn.classList.toggle('is-active', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  function clearFilters(silent) {
    query = ''; activeFilter = 'all'; if (searchInput.value) searchInput.value = ''; applyFilters();
    if (!silent) searchInput.focus({ preventScroll: true });
  }
  $$('[data-filter]').forEach(btn => btn.addEventListener('click', () => { activeFilter = btn.dataset.filter; applyFilters(); }));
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
    demoOpen.href = f.href ? new URL(f.href, demo.project.url).href : demo.project.url;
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
    if (currentFrames().length < 2) on = false;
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
    // Keep a frame-specific destination stable while the visitor is about to open it.
    if (demoOpen.matches(':hover, :focus')) {
      demo.lastTs = ts;
      demo.raf = requestAnimationFrame(tick);
      return;
    }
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
    demo.project = p; demo.frame = 0; demo._resume = false;
    demoKicker.textContent = `截图演示 · ${p.index} / ${String(p.frames.length).padStart(2, '0')} 张实拍`;
    demoTitle.textContent = p.name;
    demoNote.hidden = !p.note; if (p.note) demoNote.textContent = p.note;
    modal.classList.toggle('single-frame', p.frames.length === 1);
    resetPlaybackLoop(); demoImg.classList.remove('is-ready'); demoImg.removeAttribute('src');
    modal.hidden = false; document.body.classList.add('modal-open');
    renderThumbs(); showFrame(frame);
    const panel = $('.modal-panel', modal); panel.scrollTop = 0; panel.focus({ preventScroll: true });
    setPlaying(!prefersReducedMotion);
  }
  function closeDemo() {
    if (modal.hidden) return;
    resetPlaybackLoop(); modal.hidden = true; document.body.classList.remove('modal-open'); demo.project = null; demoImg.removeAttribute('src'); demoThumbs.innerHTML = '';
    if (demo.openedFrom && typeof demo.openedFrom.focus === 'function') { try { demo.openedFrom.focus({ preventScroll: true }); } catch (e) { /* no-op */ } }
  }
  function nextFrame(d = 1) { if (currentFrames().length < 2) return; showFrame(demo.frame + d); if (demo.playing) { demo.elapsed = 0; } }
  function togglePlay() { if (currentFrames().length > 1) setPlaying(!demo.playing); }

  grid.addEventListener('click', (e) => { const btn = e.target.closest('[data-demo]'); if (!btn) return; const frame = btn.dataset.frame !== undefined ? Number(btn.dataset.frame) : 0; openDemo(btn.dataset.demo, frame); });
  $('#randomBtn').addEventListener('click', () => { const p = PROJECTS[Math.floor(Math.random() * PROJECTS.length)]; const frame = Math.floor(Math.random() * p.frames.length); openDemo(p.slug, frame); });
  $('#demoClose').addEventListener('click', closeDemo);
  $('.modal-backdrop', modal).addEventListener('click', closeDemo);
  $('#demoPrev').addEventListener('click', () => nextFrame(-1));
  $('#demoNext').addEventListener('click', () => nextFrame(1));
  demoPlay.addEventListener('click', togglePlay);
  demoThumbs.addEventListener('click', (e) => { const t = e.target.closest('[data-frame]'); if (!t) return; showFrame(Number(t.dataset.frame)); if (demo.playing) demo.elapsed = 0; });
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
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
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
