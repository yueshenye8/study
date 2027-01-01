/* 学习总结知识库 · 条目数据（由 AI 总结后推送到此文件，页面会自动加载）
 * 字段说明：
 *   id        唯一标识，建议 kebab-case，如 "threejs-collision"
 *   cat       分类 id：tech(技术) / biz(业务) / game(游戏) / ai(AI)
 *   title     标题
 *   summary   一句话总结（卡片展示）
 *   tags      标签数组
 *   content   详细内容（纯文本，可含换行）
 *   date      日期 YYYY-MM-DD（createdAt/updatedAt 会自动按此生成）
 */
window.KB_REMOTE_NOTES = [
  {
    "id": "versailles-snow-threejs-roam",
    "cat": "game",
    "title": "重庆融创·凡尔赛花园（一期）雪景 Three.js 漫游",
    "summary": "单文件离线 Three.js 雪景漫游：按卫星图还原一期，可第三人称走动、划船、泳池游泳，带脚印与小地图。",
    "tags": [
      "Three.js",
      "单文件HTML",
      "3D场景复刻",
      "雪景漫游"
    ],
    "date": "2027-01-01",
    "content": "- 在线体验：https://4mk0gxw1hf010.doubao.link/app/app_17n0ftfh9k1\n- 形态：单个离线 HTML（Three.js 内联打包），适配荣耀平板 10 横屏 / 电脑 / 手机。\n- 场景：按卫星图与世界坐标还原融创·凡尔赛花园一期——孝泉湖、环路 37 排联排别墅（积雪双坡屋顶）、东门三拱门、会所与泳池、木栈道与观湖亭。\n- 交互：拖动转视角、WASD 第三人称走动、Shift 快走、右侧地名切换视角、自动巡游 / 俯瞰；小地图显示全局与朝向。\n- 玩法：孝泉湖上 E 键上下木船，W/S 划船、A/D 转向；会所泳池可下水，俯卧划水姿态 + 水波涟漪；小区红线内雪地随处可走并留脚印。\n- 碰撞：建筑/围墙/绿篱/树/喷泉/栏杆/湖面用旋转矩形与圆形碰撞体，避免穿墙。"
  },
  {
    "id": "ez-tree-threejs-trees",
    "cat": "game",
    "title": "EZ-Tree：调参数实时生成 3D 树的 Three.js 开源库",
    "summary": "MIT 开源 Three.js 建树库，调参数实时生成松/橡/灌木并可导出 GLB；游戏里可按 GLB、内嵌或运行时生成三种方式接入。",
    "tags": [
      "Three.js",
      "EZ-Tree",
      "3D树木",
      "GLB",
      "开源工具"
    ],
    "date": "2027-01-01",
    "content": "- 是什么：github.com/dgreenheck/ez-tree，MIT 可商用，Three.js 程序化建树库；浏览器调参实时生成，在线版 eztree.dev 有中文界面，可导出 GLB 给 three.js / Unity / Blender。\n- 能力：15 套预设（Ash/Oak/Pine/Aspen 大中小 + Bush 1-3 + Trellis）、50+ 参数、seed 可复现；generate() 重建、update(t) 风动、generateLODs() 分级 LOD；npm 包 @dgreenheck/ez-tree 1.1.0（three >= 0.167）。\n- 接入：① 现成 GLB，0.5~1.1MB/棵，贴图内嵌，归一化为树高 1、基部 y=0，scale 即米数；② 单文件离线：GLB 转 base64 + GLTFLoader.parse（file:// 不能 fetch，GLTFLoader 要单独打包；r160 实测可读）；③ 运行时生成并同树种合并：37 棵 349k 面 11 draw call、单文件 951KB；大量摆放用 InstancedMesh（200 棵 2 draw call）。\n- 风动 GLB 不带：clone 材质后 onBeforeCompile 改 begin_vertex，按 position.y 平方加权摆动。\n- 踩坑：导出前先 generate() 否则带上所有 LOD；贴图压 512px webp、树皮改 jpeg，否则单文件 3~5MB；叶片 alphaTest 双面 overdraw 高；降面数打 0.6~0.8 折；卡通描边用分支 pajama-studio/ez-tree-toon。\n- 资产入库：assets/ez-trees/ 下 8 棵 glb（橡树/白蜡/松树各 2 棵 + 灌木 2 种，已归一化）；图例页 + 可一键复制的使用提示词：https://yueshenye8.github.io/study/assets/ez-trees/gallery.html"
  },
  {
    "id": "elemental-serenity-threejs-diorama",
    "cat": "game",
    "title": "Elemental Serenity：Three.js 森林四季天气开源项目",
    "summary": "MIT 开源的 Three.js 森林小景：四季×昼夜 8 套调色板、GLSL 草浪/水面、雨雪闪电、空间音频，可作 3D 场景美术标杆。",
    "tags": [
      "Three.js",
      "开源项目",
      "WebGL",
      "着色器",
      "天气系统"
    ],
    "date": "2027-01-01",
    "content": "- 仓库 github.com/SahilK-027/Elemental-Serenity（代码 MIT），在线 https://elemental-serenity.vercel.app/ ，技术栈 Three.js 0.182 + Vite 6 + GSAP + vite-plugin-glsl + three-perf；URL 加 ?mode=debug 开启 lil-gui 调参面板与 FPS 监控。\n- 原始图例（官方四联图：夏夜 / 秋日 / 冬雪 / 雨天闪电）+ 移植版实测截图：https://yueshenye8.github.io/study/assets/elemental-serenity/gallery.html\n- 草：整片草是一个 InstancedMesh，每片草叶在顶点着色器里 billboard 转向相机；一张 RGB 控制贴图决定路/草密/粗细/风强；风场用 fbm 噪声全在顶点着色器算。四档画质草量 10000/12500/25000/50000，存 localStorage。\n- 季节与昼夜：4 季 × 2 时段共 8 套调色板，由 SeasonManager 单例广播；切换时 JS 先插值好颜色，着色器按 u_seasonBlend 混合，不掉帧。\n- 天气与音频：雨用 900 段 LineSegments、雪用 600 个 Points（CPU 更新 BufferAttribute 重生）；Web Audio 空间音频按距离衰减；移除对象必须 dispose() 防显存泄漏（作者说崩溃/泄漏就是靠这个治好的）。\n- 授权边界：代码 MIT 可自由借鉴；模型另算——木桥 CC BY-NC（非商用）、帐篷 CC BY 需署名。移植进单文件 r160 游戏要：GLSL 内联成字符串、去掉 GLB/HDR/贴图外链、按 r160 的 shader chunk 位置注入。\n- 本地副本：D:\\doubao\\work\\2027-01-01\\new-chat-2\\Elemental-Serenity（务必从 D: 真实路径启动，见条目 vite-junction-path-glsl-load-fail）。"
  },
  {
    "id": "threejs-instanced-grass-weather-singlefile",
    "cat": "game",
    "title": "单文件 r160 移植：实例化草浪 + 雨雪与四季切换",
    "summary": "把 Elemental Serenity 的草浪/雨雪压成单文件：InstancedMesh 草叶在顶点着色器 billboard 并随风弯，雨 LineSegments、雪 Points，四季配色 lerp。",
    "tags": [
      "Three.js",
      "单文件HTML",
      "实例化渲染",
      "着色器",
      "粒子"
    ],
    "date": "2027-01-01",
    "content": "- 成果文件：D:\\doubao\\work\\2027-01-01\\new-chat-2\\grass-weather-demo.html（约 700KB，内联与 word-isle 同一份 three r160 全局构建，离线双击可开）。草密度低/中/高 = 4500/11000/20000 片；四季预设 春·晴 / 夏·雨 / 秋·大风 / 冬·雪；右上“自己调一调”可改草叶深浅色、地面色、天空色、风力、雨雪开关并存 localStorage。四季实测截图：https://yueshenye8.github.io/study/assets/elemental-serenity/gallery.html\n- 草叶几何：PlaneGeometry(0.13,1,1,4) 上移 0.5 并让 x 随 y 收尖；InstancedMesh 矩阵只放平移，缩放放自定义属性 aBaseScale、xz 放 aWorldPosition。\n- 材质注入（MeshStandardMaterial.onBeforeCompile，四段）：common 里加 fbm 风场 calculateWindVector + rotateUV/rotateAxis；beginnormal_vertex 换成 objectNormal = (0,1,0) 让草像地面一样受光；begin_vertex 里按 atan 把 xz 旋向相机（billboard）、乘 aBaseScale、按 position.y 平方加权绕 cross(windDir, up) 弯曲；color_fragment 里用 smoothstep(position.y) 在 shadow → dark → light 三色混合。\n- 摆放与地面：圆盘半径 15.2 拒绝采样，离小路中心线 <1.05 不长草；地面 PlaneGeometry(38,38,90,90) 与草共用同一个 heightAt(x,z) 正弦地形函数，草按 heightAt 落地。\n- 雨雪：雨 900 根 LineSegments，每帧 CPU 更新头尾点（长度 = 速度×0.08，头亮尾暗、AdditiveBlending）；雪 700 个 Points + 32px 径向渐变 CanvasTexture + sin 摆动；落到 heightAt 即重生。\n- 换季过渡：PRESETS 里存 hex 色值、风参数、是否雨雪；切换后 0.9 秒 smoothstep 在 from→tgt 间 lerp 颜色，applyCur() 统一写 background / fog / groundMat / 草三色 / sun / hemi / 风 uniforms。\n- 复用方式：把 GRASS_* 注入串、makeGrassMaterial()、buildGrass()、RainSystem、SnowSystem 拷进目标单文件游戏，再把 heightAt 和小路判断换成目标场景自己的即可；非 Three 的 2D 小游戏只能另做 2D 版。"
  },
  {
    "id": "threejs-grass-doubleside-normal-flip",
    "cat": "game",
    "title": "Three.js 双面草叶背面法线翻转导致一半草发黑",
    "summary": "billboard 草叶用 DoubleSide 时背面法线被 faceDirection 翻成朝下只剩暗面；片元里接管 normal_fragment_begin 并补 nonPerturbedNormal 即修复。",
    "tags": [
      "Three.js",
      "着色器",
      "法线",
      "踩坑"
    ],
    "date": "2027-01-01",
    "content": "- 现象：实例化 billboard 草叶用 MeshStandardMaterial + side: DoubleSide，约一半草发黑发暗；改 FrontSide 后大部分草直接被裁剪看不见（billboard 朝向让背面朝向相机）。\n- 原因：r160 的 normal_fragment_begin 在 DOUBLE_SIDED 下会执行 normal *= faceDirection；我们把 objectNormal 设成 (0,1,0) 模拟地面受光，背面一翻就变成朝下法线，只剩半球光的地面暗色。\n- 修法：在 onBeforeCompile 里把片元 '#include <normal_fragment_begin>' 整段替换为：vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;（不乘 faceDirection）。漏写 nonPerturbedNormal 会编译报 undeclared identifier。\n- 效果与代价：草色明亮均匀、四季配色明显；丢掉背面的明暗差异，风格化场景完全可接受。"
  },
  {
    "id": "vite-junction-path-glsl-load-fail",
    "cat": "tech",
    "title": "Vite 项目在路径映射目录下启动会卡在加载页",
    "summary": "经 C 盘映射目录启动 Vite 时真实路径不一致，glsl 插件不生效、页面卡 Loading、build 报 fileName 绝对路径；cd 到真实磁盘路径启动即可。",
    "tags": [
      "Vite",
      "Windows",
      "排障",
      "Three.js"
    ],
    "date": "2027-01-01",
    "content": "- 现象：vite dev 页面一直停在 Loading assets...，控制台报 Failed to load module script ... MIME type of \"\"（指向 reveal 的 vertex/fragment.glsl），服务端日志有 Pre-transform error: Failed to load url /src/main.js (resolved id: D:/...). Does the file exist?；vite build 报 emitted chunks/assets fileName must not be absolute: \"D:/.../index.html\"。\n- 原因：项目位于 C:\\Users\\qyduan\\Doubao\\...（映射到 D:\\doubao\\...），进程 cwd 是 C: 写法而 Vite 把 root 解析成 D: 真实路径，两边不一致，导致 vite-plugin-glsl 的 transform 不执行，.glsl 被当静态文件原样返回（无 Content-Type），浏览器拒收为模块。\n- 解决：cd 到真实路径 D:\\doubao\\work\\<项目> 再 npm run dev / npm run build；从 D: 启动后 66 个资源全部正常加载，build 22 秒成功（dist/assets/index-*.js 约 1.29MB）。\n- 一般化：Windows 存在 subst、目录联接（junction）、软链接时，Vite / Rollup 命令行必须在物理真实路径下执行；也适用于其他依赖 id/path 匹配的插件。"
  },
  {
    "id": "browser-split-screen-side-by-side",
    "cat": "tech",
    "title": "浏览器左右分屏对着看：窗口贴靠、Edge 分屏、Chrome 扩展",
    "summary": "两页对着看：Win+←/→ 两窗口各占半边最通用；Edge 自带页内分屏；Chrome 需扩展或窗口贴靠。",
    "tags": [
      "浏览器",
      "分屏",
      "Windows",
      "Edge",
      "效率技巧"
    ],
    "date": "2027-01-01",
    "content": "- 通用做法（Chrome/Edge 都行）：开两个窗口分别放要对比的页面，选中窗口按 Win+← / Win+→ 左右贴靠各占半边；也可把窗口拖到屏幕左右边缘自动贴靠。Win11 按 Win+Z 可选贴靠布局。\n- Edge 自带分屏：工具栏分屏按钮，或标签页右键把该页添加到分屏窗口 / 选分屏，同一窗口内左右各一个独立页面，中间分隔条可拖宽度，适合同一网站或文档对照。\n- Chrome 无原生分屏：装扩展（如 Tab Resize、Split Screen），或直接用两个窗口贴靠，稳定一样好。\n- 跨应用对照：浏览器贴靠一半，PDF 阅读器/Word 贴靠另一半，同样 Win+←/→。\n- 单页想悬浮不占屏：小窗播放/画中画，或用 PowerToys 的“始终置顶”固定窗口。"
  },
  {
    "id": "game-kit-natural-effects-library",
    "cat": "game",
    "title": "游戏特效组件库 GameKit：17 个自然特效组件，勾选即出提示词",
    "summary": "把 Elemental Serenity 拆成 17 个可复用特效组件（天气/植被/氛围光影/地形水面/系统工具），按分类勾选自动拼好给 AI 的中文提示词，一键复制。",
    "tags": [
      "Three.js",
      "组件库",
      "提示词",
      "特效",
      "GameKit"
    ],
    "date": "2027-01-01",
    "content": "- 地址：https://yueshenye8.github.io/study/assets/game-kit/index.html\n- 用法：勾选一个或多个组件卡片 → 顶部自动生成整段中文提示词（含通用约束：Three.js r160 单文件离线、荣耀平板 10 横屏 ≥55fps、可插拔模块 init/update/dispose、程序化生成不引外部素材）→ 点复制粘贴给 AI 即出同款效果；可切换“从零新建单文件 / 合并进现有游戏”两种口吻。\n- 5 类 17 个组件：天气（雨幕、飘雪、闪电雷暴、风线、远近雾）；植被（实例化草浪、落叶、灌木花丛）；氛围光影（天空穹顶昼夜+日月星、萤火虫、篝火、四季/昼夜调色系统）；地形水面（着色水面、路径染色地面）；系统工具（开场 Reveal、调参面板+FPS、程序化环境音）。\n- 每个组件的提示词都带「效果 + 实现方式（具体到几何/着色器/参数）+ 可调参数」三段，参数取自 Elemental Serenity 源码实测值（如雨 900 段 LineSegments、雪 600 Points、萤火虫 50 个、天空穹顶 8 套预设、草叶 shader 四段注入与 nonPerturbedNormal 修复）。\n- 授权：只提示程序化生成、不含原项目的模型素材（木桥 CC BY-NC 非商用、帐篷 CC BY 需署名）。"
  }
];
