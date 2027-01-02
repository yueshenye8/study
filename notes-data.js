/* 学习总结知识库 · 条目数据（由 AI 总结后推送到此文件，页面会自动加载）
 * 字段说明：
 *   id        唯一标识，建议 kebab-case，如 "threejs-collision"
 *   cat       分类 id：tech(技术) / biz(业务) / game(游戏) / prompt(提示词) / ai(AI)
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
      "单文件HTML"
    ],
    "date": "2027-01-01",
    "content": "- 在线体验：https://4mk0gxw1hf010.doubao.link/app/app_17n0ftfh9k1\n- 形态：单个离线 HTML（Three.js 内联打包），适配荣耀平板 10 横屏 / 电脑 / 手机。\n- 场景：按卫星图与世界坐标还原融创·凡尔赛花园一期——孝泉湖、环路 37 排联排别墅（积雪双坡屋顶）、东门三拱门、会所与泳池、木栈道与观湖亭。\n- 交互：拖动转视角、WASD 第三人称走动、Shift 快走、右侧地名切换视角、自动巡游 / 俯瞰；小地图显示全局与朝向。\n- 玩法：孝泉湖上 E 键上下木船，W/S 划船、A/D 转向；会所泳池可下水，俯卧划水姿态 + 水波涟漪；小区红线内雪地随处可走并留脚印。\n- 碰撞：建筑/围墙/绿篱/树/喷泉/栏杆/湖面用旋转矩形与圆形碰撞体，避免穿墙。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "ez-tree-threejs-trees",
    "cat": "game",
    "title": "EZ-Tree：调参数实时生成 3D 树的 Three.js 开源库",
    "summary": "MIT 开源 Three.js 建树库，调参数实时生成松/橡/灌木并可导出 GLB；游戏里可按 GLB、内嵌或运行时生成三种方式接入。",
    "tags": [
      "Three.js",
      "EZ-Tree",
      "开源工具"
    ],
    "date": "2027-01-01",
    "content": "<div class=\"callout info\"><p><strong>是什么：</strong><a href=\"https://github.com/dgreenheck/ez-tree\">github.com/dgreenheck/ez-tree</a>，MIT 可商用，Three.js 程序化建树库；浏览器调参实时生成，在线版 <a href=\"https://eztree.dev\">eztree.dev</a> 有中文界面，可导出 GLB 给 three.js / Unity / Blender。</p></div>\n<h2>能力一览</h2>\n<ul>\n<li>15 套预设（Ash / Oak / Pine / Aspen 大中小 + Bush 1-3 + Trellis），50+ 参数，seed 可复现</li>\n<li>generate() 重建、update(t) 风动、generateLODs() 分级 LOD</li>\n<li>npm 包 @dgreenheck/ez-tree 1.1.0（three &gt;= 0.167）</li>\n</ul>\n<h2>三种接入方式</h2>\n<table><thead><tr><th>方式</th><th>要点</th></tr></thead><tbody>\n<tr><td>现成 GLB</td><td>0.5~1.1MB/棵，贴图内嵌，归一化为树高 1、基部 y=0，scale 即米数</td></tr>\n<tr><td>单文件离线</td><td>GLB 转 base64 + GLTFLoader.parse（file:// 不能 fetch，GLTFLoader 要单独打包；r160 实测可读）</td></tr>\n<tr><td>运行时生成</td><td>同树种合并：37 棵 349k 面 11 draw call、单文件 951KB；大量摆放用 InstancedMesh（200 棵 2 draw call）</td></tr>\n</tbody></table>\n<p>风动 GLB 不带：clone 材质后 onBeforeCompile 改 begin_vertex，按 position.y 平方加权摆动。</p>\n<h2>踩坑</h2>\n<div class=\"callout warn\">\n<p><strong>导出与贴图：</strong>导出前先 generate() 否则带上所有 LOD；贴图压 512px webp、树皮改 jpeg，否则单文件 3~5MB；只用 5 张 512px webp 贴图内联（原版 4 张 1024 图会让单文件涨到 3~5MB）。</p>\n<p><strong>渲染：</strong>叶片 alphaTest 双面 overdraw 高；降面数打 0.6~0.8 折；卡通描边用分支 pajama-studio/ez-tree-toon。</p>\n<p><strong>天空硬边：</strong>渐变天空球 shader 末尾必须补 <code>#include &lt;tonemapping_fragment&gt;</code> 与 <code>#include &lt;colorspace_fragment&gt;</code>，否则天空与远处雾接缝出现硬边。</p>\n<p><strong>草丛：</strong>原 buildGrass 出来像绿色碎片，直接弃用只留草地+石头；官方 grass.glb + InstancedMesh 才是真草（见下方草坪器）。</p>\n</div>\n<h2>资产与在线 Demo</h2>\n<ul>\n<li>资产入库：assets/ez-trees/ 下 8 棵 glb（橡树/白蜡/松树各 2 棵 + 灌木 2 种，已归一化）</li>\n<li>图例页 + 可一键复制的使用提示词：<a href=\"https://yueshenye8.github.io/study/assets/ez-trees/gallery.html\">assets/ez-trees/gallery.html</a></li>\n<li>在线 Demo（37 棵树林，单文件离线 951KB）：<a href=\"https://yueshenye8.github.io/study/assets/ez-trees/ez-tree-forest.html\">ez-tree-forest.html</a> —— 白蜡 8 + 橡树 8 + 松树 9 + 灌木 12，种子固定可复现，点「重新播种」换一片新林；拖动旋转 / 双指缩放 / 右上全屏；每树种 1 树干 mesh + 1 树叶 mesh 合并渲染，全场景 11 draw call / 349k 面</li>\n</ul>\n<h2>免代码工具</h2>\n<table><thead><tr><th>工具</th><th>地址</th><th>一句话</th></tr></thead><tbody>\n<tr><td>🪄 造树器</td><td><a href=\"https://yueshenye8.github.io/study/assets/game-kit/tree-maker.html\">tree-maker.html</a></td><td>22 种树免代码调参，一键 GLB / 提示词</td></tr>\n<tr><td>🌿 草坪器</td><td><a href=\"https://yueshenye8.github.io/study/assets/game-kit/grass-maker.html\">grass-maker.html</a></td><td>官方 grass.glb 实例化 + 三色小花，1 个 draw call</td></tr>\n</tbody></table>\n<details><summary>🪄 造树器 · 详细说明</summary>\n<p>22 种树 = 官方 16 + 扩展垂柳 / 白桦 / 云杉 / 红枫；选树种 / 换种子 / 调叶量·枝密度·叶色（原色/嫩绿/青绿/秋黄/橙红/火红）/ 标准 or 精简面数，实时预览，一键下载归一化 GLB（树高 1、基部 y=0）或复制给 AI 的整段提示词；白桦/柳树皮与白杨金秋叶已换回官方原版贴图。</p>\n</details>\n<details><summary>🌿 草坪器 · 详细说明</summary>\n<p>官方 Grass 模块里的 grass.glb 实例化 + 三色小花：一簇草（12 顶点 6 三角面，贴图内嵌）铺成 InstancedMesh，整片草只 1 个 draw call；可调草高 / 密度 / 半径 / 斑块感 / 草色（原绿·嫩绿·深绿·墨绿·秋黄）/ 风强 / 三色小花数量与大小，🎲 换种子可复现，一键「复制给 AI」（参数 + 4 个 glb 地址 + 可抄的运行时生成代码含顶点风 shader）。</p>\n<p>草坪不走 GLB 导出（2 万株烘成 GLB 会上百 MB）；官方资产已放 assets/game-kit/grass/ 下：grass.glb + flower_white / flower_blue / flower_yellow.glb。25,000 株 1 个 draw call（12 顶点/株）。</p>\n</details>",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "elemental-serenity-threejs-diorama",
    "cat": "game",
    "title": "Elemental Serenity：Three.js 森林四季天气开源项目",
    "summary": "MIT 开源的 Three.js 森林小景：四季×昼夜 8 套调色板、GLSL 草浪/水面、雨雪闪电、空间音频，可作 3D 场景美术标杆。",
    "tags": [
      "Three.js",
      "着色器",
      "开源工具"
    ],
    "date": "2027-01-01",
    "content": "<div class=\"callout info\"><p><strong>仓库：</strong><a href=\"https://github.com/SahilK-027/Elemental-Serenity\">github.com/SahilK-027/Elemental-Serenity</a>（代码 MIT），在线 <a href=\"https://elemental-serenity.vercel.app/\">elemental-serenity.vercel.app</a>；技术栈 Three.js 0.182 + Vite 6 + GSAP + vite-plugin-glsl + three-perf；URL 加 <code>?mode=debug</code> 开启 lil-gui 调参面板与 FPS 监控。</p></div>\n<p>原始图例（官方四联图：夏夜 / 秋日 / 冬雪 / 雨天闪电）+ 移植版实测截图：<a href=\"https://yueshenye8.github.io/study/assets/elemental-serenity/gallery.html\">assets/elemental-serenity/gallery.html</a></p>\n<h2>核心实现：草</h2>\n<ul>\n<li>整片草是一个 InstancedMesh，每片草叶在顶点着色器里 billboard 转向相机</li>\n<li>一张 RGB 控制贴图决定路 / 草密 / 粗细 / 风强</li>\n<li>风场用 fbm 噪声全在顶点着色器算</li>\n<li>四档画质草量 10000 / 12500 / 25000 / 50000，存 localStorage</li>\n</ul>\n<h2>季节与昼夜</h2>\n<p>4 季 × 2 时段共 <strong>8 套调色板</strong>，由 SeasonManager 单例广播；切换时 JS 先插值好颜色，着色器按 <code>u_seasonBlend</code> 混合，不掉帧。</p>\n<h2>天气与音频</h2>\n<ul>\n<li>雨用 900 段 LineSegments、雪用 600 个 Points（CPU 更新 BufferAttribute 重生）</li>\n<li>Web Audio 空间音频按距离衰减</li>\n<li>移除对象必须 dispose() 防显存泄漏（作者说崩溃/泄漏就是靠这个治好的）</li>\n</ul>\n<h2>授权边界</h2>\n<div class=\"callout warn\"><p>代码 MIT 可自由借鉴；模型另算——木桥 CC BY-NC（非商用）、帐篷 CC BY 需署名。</p></div>\n<h2>移植要点</h2>\n<p>移植进单文件 r160 游戏要：GLSL 内联成字符串、去掉 GLB/HDR/贴图外链、按 r160 的 shader chunk 位置注入。</p>\n<h2>本地副本</h2>\n<p>聊天目录 Elemental-Serenity/（务必从真实路径启动，见条目 vite-junction-path-glsl-load-fail）。</p>",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "threejs-instanced-grass-weather-singlefile",
    "cat": "game",
    "title": "单文件 r160 移植：实例化草浪 + 雨雪与四季切换",
    "summary": "Elemental Serenity 草浪/雨雪单文件化：InstancedMesh 草叶顶点着色器 billboard + 风弯，雨 LineSegments、雪 Points，四季配色 lerp。",
    "tags": [
      "Three.js",
      "单文件HTML",
      "着色器"
    ],
    "date": "2027-01-01",
    "content": "<div class=\"callout info\"><p><strong>成果文件：</strong>聊天目录 grass-weather-demo.html（约 700KB，内联与 word-isle 同一份 three r160 全局构建，离线双击可开）。草密度低/中/高 = 4500 / 11000 / 20000 片；四季预设 春·晴 / 夏·雨 / 秋·大风 / 冬·雪；右上「自己调一调」可改草叶深浅色、地面色、天空色、风力、雨雪开关并存 localStorage。四季实测截图：<a href=\"https://yueshenye8.github.io/study/assets/elemental-serenity/gallery.html\">gallery.html</a>。</p></div>\n<h2>草叶几何与材质</h2>\n<ul>\n<li>几何：PlaneGeometry(1.13, 1, 1, 4) 上移 0.5 并让 x 随 y 收尖；InstancedMesh 矩阵只放平移，缩放放自定义属性 aBaseScale、xz 放 aWorldPosition</li>\n<li>common 注入：fbm 风场 calculateWindVector + rotateUV / rotateAxis</li>\n<li>beginnormal_vertex 注入：objectNormal = (0,1,0)，让草像地面一样受光</li>\n<li>begin_vertex 注入：按 atan 把 xz 旋向相机（billboard）、乘 aBaseScale、按 position.y 平方加权绕 cross(windDir, up) 弯曲</li>\n<li>color_fragment 注入：用 smoothstep(position.y) 在 shadow → dark → light 三色混合</li>\n</ul>\n<h2>摆放与地形</h2>\n<p>圆盘半径 15.2 拒绝采样，离小路中心线 &lt; 1.05 不长草；地面 PlaneGeometry(38, 38, 90, 90) 与草共用同一个 heightAt(x, z) 正弦地形函数，草按 heightAt 落地。</p>\n<h2>雨雪</h2>\n<ul>\n<li>雨：900 根 LineSegments，每帧 CPU 更新头尾点（长度 = 速度 × 0.08，头亮尾暗、AdditiveBlending）</li>\n<li>雪：700 个 Points + 32px 径向渐变 CanvasTexture + sin 摆动；落到 heightAt 即重生</li>\n</ul>\n<h2>换季过渡</h2>\n<p>PRESETS 里存 hex 色值、风参数、是否雨雪；切换后 0.9 秒 smoothstep 在 from → tgt 间 lerp 颜色，applyCur() 统一写 background / fog / groundMat / 草三色 / sun / hemi / 风 uniforms。</p>\n<h2>复用方式</h2>\n<div class=\"callout ok\"><p>把 GRASS_* 注入串、makeGrassMaterial()、buildGrass()、RainSystem、SnowSystem 拷进目标单文件游戏，再把 heightAt 和小路判断换成目标场景自己的即可；非 Three 的 2D 小游戏只能另做 2D 版。</p></div>",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "threejs-grass-doubleside-normal-flip",
    "cat": "game",
    "title": "Three.js 双面草叶背面法线翻转导致一半草发黑",
    "summary": "DoubleSide 草叶背面法线被 faceDirection 翻成朝下只剩暗面；片元接管 normal_fragment_begin 补 nonPerturbedNormal 修复。",
    "tags": [
      "Three.js",
      "着色器"
    ],
    "date": "2027-01-01",
    "content": "- 现象：实例化 billboard 草叶用 MeshStandardMaterial + side: DoubleSide，约一半草发黑发暗；改 FrontSide 后大部分草直接被裁剪看不见（billboard 朝向让背面朝向相机）。\n- 原因：r160 的 normal_fragment_begin 在 DOUBLE_SIDED 下会执行 normal *= faceDirection；我们把 objectNormal 设成 (0,1,0) 模拟地面受光，背面一翻就变成朝下法线，只剩半球光的地面暗色。\n- 修法：在 onBeforeCompile 里把片元 '#include <normal_fragment_begin>' 整段替换为：vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;（不乘 faceDirection）。漏写 nonPerturbedNormal 会编译报 undeclared identifier。\n- 效果与代价：草色明亮均匀、四季配色明显；丢掉背面的明暗差异，风格化场景完全可接受。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "vite-junction-path-glsl-load-fail",
    "cat": "tech",
    "title": "Vite 项目在路径映射目录下启动会卡在加载页",
    "summary": "经 C 盘映射目录启动 Vite 时真实路径不一致，glsl 插件不生效、页面卡 Loading、build 报 fileName 绝对路径；cd 到真实磁盘路径启动即可。",
    "tags": [
      "Vite",
      "Windows"
    ],
    "date": "2027-01-01",
    "content": "- 现象：vite dev 页面一直停在 Loading assets...，控制台报 Failed to load module script ... MIME type of \"\"（指向 reveal 的 vertex/fragment.glsl），服务端日志有 Pre-transform error: Failed to load url /src/main.js (resolved id: D:/...). Does the file exist?；vite build 报 emitted chunks/assets fileName must not be absolute: \"D:/.../index.html\"。\n- 原因：项目位于 C:\\Users\\<用户>\\Doubao\\...（映射到 D:\\doubao\\...），进程 cwd 是 C: 写法而 Vite 把 root 解析成 D: 真实路径，两边不一致，导致 vite-plugin-glsl 的 transform 不执行，.glsl 被当静态文件原样返回（无 Content-Type），浏览器拒收为模块。\n- 解决：cd 到真实路径 D:\\doubao\\work\\<项目> 再 npm run dev / npm run build；从 D: 启动后 66 个资源全部正常加载，build 22 秒成功（dist/assets/index-*.js 约 1.29MB）。\n- 一般化：Windows 存在 subst、目录联接（junction）、软链接时，Vite / Rollup 命令行必须在物理真实路径下执行；也适用于其他依赖 id/path 匹配的插件。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "browser-split-screen-side-by-side",
    "cat": "tech",
    "title": "浏览器左右分屏对着看：窗口贴靠、Edge 分屏、Chrome 扩展",
    "summary": "两页对着看：Win+←/→ 两窗口各占半边最通用；Edge 自带页内分屏；Chrome 需扩展或窗口贴靠。",
    "tags": [
      "Windows",
      "效率技巧"
    ],
    "date": "2027-01-01",
    "content": "- 通用做法（Chrome/Edge 都行）：开两个窗口分别放要对比的页面，选中窗口按 Win+← / Win+→ 左右贴靠各占半边；也可把窗口拖到屏幕左右边缘自动贴靠。Win11 按 Win+Z 可选贴靠布局。\n- Edge 自带分屏：工具栏分屏按钮，或标签页右键把该页添加到分屏窗口 / 选分屏，同一窗口内左右各一个独立页面，中间分隔条可拖宽度，适合同一网站或文档对照。\n- Chrome 无原生分屏：装扩展（如 Tab Resize、Split Screen），或直接用两个窗口贴靠，稳定一样好。\n- 跨应用对照：浏览器贴靠一半，PDF 阅读器/Word 贴靠另一半，同样 Win+←/→。\n- 单页想悬浮不占屏：小窗播放/画中画，或用 PowerToys 的“始终置顶”固定窗口。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "game-kit-natural-effects-library",
    "cat": "game",
    "title": "场景组件库 GameKit：组件勾选生成 AI 提示词 + 5 件免代码工具",
    "summary": "把 Elemental Serenity 特效与 EZ-Tree 树木整合成 7 类可复用组件，勾选自动拼中文提示词给 AI；另附造树器、草坪器、石头构造器、篝火构造器、房子构造器五件免代码工具。",
    "tags": [
      "Three.js",
      "EZ-Tree",
      "提示词",
      "免代码",
      "开源工具"
    ],
    "date": "2027-01-01",
    "content": "<div class=\"callout info\"><p><strong>地址：</strong><a href=\"https://yueshenye8.github.io/study/assets/game-kit/index.html\">yueshenye8.github.io/study/assets/game-kit/index.html</a>（自动跳转页，实际页面托管在 CDN；原名\"游戏特效组件库\"，现名\"场景组件库\"，已放在知识库最外层菜单）</p></div>\n<div class=\"callout ok\"><p><strong>用法：</strong>勾选一个或多个组件卡片 → 顶部自动生成整段中文提示词 → 点复制粘贴给 AI 即出同款效果；可切换\"从零新建单文件 / 合并进现有游戏\"两种口吻。提示词自带通用约束：Three.js r160 单文件离线、荣耀平板 10 横屏 ≥55fps、可插拔模块 init/update/dispose、程序化生成不引外部素材。</p></div>\n<h2>组件清单（7 类 33 个）</h2>\n<p>现为 <strong>7 类 33 个</strong>（早期 6 类 25 个，后续陆续新增）；另含 5 张「工具卡」点开即用，不参与勾选与计数。</p>\n<table><thead><tr><th>分类</th><th>组件</th></tr></thead><tbody>\n<tr><td>天气</td><td>雨幕、飘雪、闪电雷暴、风线、远近雾</td></tr>\n<tr><td>植被</td><td>实例化草浪、落叶、灌木花丛</td></tr>\n<tr><td>树木</td><td>橡树 A/B、白蜡 A/B、松树 A/B 各 2 棵 + 灌木、大灌木（GLB 资产在 assets/ez-trees/）</td></tr>\n<tr><td>氛围光影</td><td>天空穹顶昼夜+日月星、萤火虫、篝火、四季/昼夜调色系统</td></tr>\n<tr><td>地形水面</td><td>着色水面、路径染色地面</td></tr>\n<tr><td>系统工具</td><td>开场 Reveal、调参面板+FPS、程序化环境音</td></tr>\n</tbody></table>\n<h2>提示词三段式</h2>\n<p>每个组件的提示词都带 <strong>「效果 + 实现方式（具体到几何/着色器/参数）+ 可调参数」</strong> 三段，参数取自 Elemental Serenity 源码实测值：雨 900 段 LineSegments、雪 600 Points、萤火虫 50 个、天空穹顶 8 套预设、草叶 shader 四段注入与 nonPerturbedNormal 修复。</p>\n<h2>树木接入要求</h2>\n<p>选中任意树会自动附加「树木接入要求」：</p>\n<ul>\n<li>GLTFLoader / base64 内嵌 parse</li>\n<li>trunk+leaves 两节点</li>\n<li>树高归一化为 1，即 scale 米数</li>\n<li>InstancedMesh</li>\n<li>onBeforeCompile 改 begin_vertex 做风动</li>\n<li>实例明暗色差</li>\n<li>间距 ≥ 冠幅 × 0.8</li>\n</ul>\n<p>卡片里的\"🌱 如何拓展\"折叠说明（生成新的树）：让 AI 换预设/换 seed 重生成；用 @dgreenheck/ez-tree 参数化生成 50+ 参数；eztree.dev 调参导出 GLB；归一化上传后在组件库 COMPONENTS 加一条；批量 InstancedMesh 多 seed 混种。</p>\n<h2>实时生成工具（免代码，已并入组件库）</h2>\n<table><thead><tr><th>工具</th><th>地址</th><th>一句话亮点</th></tr></thead><tbody>\n<tr><td>🪄 造树器</td><td><a href=\"https://yueshenye8.github.io/study/assets/game-kit/tree-maker.html\">tree-maker.html</a></td><td>22 种树，一键下载 GLB / 复制给 AI</td></tr>\n<tr><td>🌿 草坪器</td><td><a href=\"https://yueshenye8.github.io/study/assets/game-kit/grass-maker.html\">grass-maker.html</a></td><td>1 万株草 = 1 个 draw call</td></tr>\n<tr><td>🪨 石头构造器</td><td><a href=\"https://yueshenye8.github.io/study/assets/game-kit/rock-maker.html\">rock-maker.html</a></td><td>程序化乱石，纯几何零贴图</td></tr>\n<tr><td>🏠 房子构造器</td><td><a href=\"https://yueshenye8.github.io/study/assets/house-maker/index.html\">house-maker/index.html</a></td><td>10 种建筑预设，实时 3D</td></tr>\n</tbody></table>\n<details><summary>🪄 造树器 · 详细说明</summary>\n<p>22 种树 = 官方 16 种 + 扩展 6 种（垂柳大/小、白桦中/大、云杉大、红枫中）；选树种 → 🎲换种子 → 拖叶量/枝密度/叶色 → 一键「下载 GLB」或「复制给 AI」，扩展树种提示词内嵌完整参数 JSON。入口：组件库左侧菜单 + 顶部横幅 + 「实时生成」分类首张工具卡。</p>\n</details>\n<details><summary>🌿 草坪器 · 详细说明</summary>\n<p>官方 grass.glb 一簇草实例化 · 1 万株 = 1 个 draw call；草高 / 密度 / 半径 / 斑块感 / 草色 / 风强 / 三色小花可调，🎲换种子可复现，一键「复制给 AI」的草坪参数 + 运行时生成代码。入口：组件库左侧菜单 + 顶部草坪器横幅 + 「实时生成」分类工具卡。官方草资产在 assets/game-kit/grass/ 下：grass.glb + flower_white / blue / yellow.glb。</p>\n</details>\n<details><summary>🪨 石头构造器 · 详细说明</summary>\n<p>纯几何零贴图 · 顶点色 + 棱面着色。7 套形态预设（灰岩 / 扁平卵石 / 高瘦立石 / 大砾石 / 青苔石 / 乱石堆 9 块 / 火山玄武石阵 6 块），种子决定形状（同一「种子 + 参数」永远同一块）。</p>\n<p>可调：大小 / 压扁 / 拉长 / 棱角 / 块面 / 青苔 / 数量(1~24) / 散落半径；面数(20/80/180 面) 与石色(灰岩/青灰/暖棕/玄武黑/砂岩)。数量&gt;1 时按种子散落并全部合并成 1 个 mesh（1 个 draw call，9 块 720 面约 40ms）。</p>\n<p>两个出口：⬇ 下载 GLB（高归一化为 1、基部 y=0、x/z 居中、顶点色 COLOR_0 内嵌无贴图，单块名 rock / 一堆名 rocks）；📋 复制给 AI（参数 + 可抄的 three.js 运行时代码 mulberry32/hash3/vnoise3/makeRockGeometry/buildRockPile + GLB 规格 + 用在哪儿）。入口：组件库左侧菜单 + 顶部横幅 + 「地形水面」分类的「🪨 程序化乱石」组件卡（可勾选进提示词）+ 「实时生成」分类工具卡 tool-rock-maker。单文件离线 HTML 约 550KB（内联 three r180）。</p>\n</details>\n<h2>踩坑</h2>\n<div class=\"callout warn\"><p><strong>石头几何噪声采样：</strong>用 IcosahedronGeometry 做位移时必须按「顶点位置」采样 3D 噪声——非索引几何逐顶点随机会把共享棱角撕开；非索引几何 computeVertexNormals 得到的就是逐面法线，正好配 flatShading。朝上的面按 (法线.y) × 噪声混青苔色 #5f7f3e。</p></div>\n<h2>授权说明</h2>\n<p>Elemental 只提示程序化生成、不含原项目的模型素材（木桥 CC BY-NC 非商用、帐篷 CC BY 需署名）；EZ-Tree 代码与导出 GLB 均为 MIT。</p>",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "3d-scene-order-template",
    "cat": "prompt",
    "title": "3D 场景复刻下单模板：六要素 + 示例截图",
    "summary": "不会写提示词也能下单：地点、参考图、天气时间、镜头、想看什么、设备，六句大白话就能做出可漫游 3D 场景。",
    "tags": [
      "提示词",
      "Three.js"
    ],
    "date": "2027-01-01",
    "content": "- 图册（空白模板 / 填好示例可一键复制 + 7 张示例截图）：https://yueshenye8.github.io/study/assets/versailles-snow/gallery.html\n- 示例成品：融创·凡尔赛花园（一期）四季昼夜漫游 https://4mk0gxw1hf010.doubao.link/app/app_17n0ftfh9k1\n- ① 地点：做一个 ______（小区 / 学校 / 老家 / 公园）的 3D 场景\n- ② 参考图：发一张地图截图，标出 这是大门 / 这是湖 / 这是中心广场\n- ③ 天气和时间：下雪 / 晴天 / 下雨；春 夏 秋 冬、白天 夜晚（可一键切换）\n- ④ 镜头：站在街中间平视 / 从高处往下看 / 边走边看 / 自动转圈（要能拖动转头、WASD 走、点按钮切视角）\n- ⑤ 想看什么：大门、中心广场、主楼、湖、泳池、几栋楼\n- ⑥ 设备：荣耀平板 10 横屏 / 电脑 / 手机\n- 可选：能坐船、能下水游泳、小地图、脚印、夜景路灯\n- 迭代不用重写提示词：直接说“加个小地图”“湖里加条船”，AI 在同一个链接上更新。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "campfire-maker-param-builder",
    "cat": "game",
    "title": "篝火构造器：拖滑条调粒子篝火，复制提示词给 AI 即用",
    "summary": "复刻 Elemental Serenity 粒子篝火做成免代码调参页：实时 3D 预览、6 套预设、一键复制给 AI 的提示词。",
    "tags": [
      "提示词",
      "免代码"
    ],
    "date": "2027-01-01",
    "content": "- 地址：https://yueshenye8.github.io/study/assets/campfire-maker/index.html （从场景组件库顶部横幅 / 左侧菜单 / 篝火卡片进入）。\n- 用法（不会写代码也行）：打开就是实时 3D 篝火，右侧分组拖滑条调 火焰 / 烟 / 火星 / 光照 / 场景 五类参数（粒子速率、寿命、大小、速度、扩散角、4 段颜色、涡流、灯光强度等），6 套预设：森林篝火 / 熊熊烈焰 / 温柔小炉 / 幽蓝鬼火 / 余烬微光 / 火星四溅；🎲 随机、↺ 重置恢复原版。\n- 复制提示词：点页面底部「📋 复制提示词」，会把当前所有参数值 + 实现方案拼成一段中文提示词，直接贴给 AI 就能在别的对话 / 游戏里生成同款篝火；也可先看提示词预览。\n- 还原的真实实现（Elemental Serenity Fire.class.js）：火焰 500 粒/秒 寿命 1s、烟 50 粒/秒 寿命 3s、余烬火星 30 粒/秒 寿命 3s，均为 Points + 自定义 ShaderMaterial，大小 / 颜色 / 闪烁随寿命走 1D 渐变曲线；双 PointLight（#fcad5c 强度 4、#f7bb76 强度 2）按噪声抖动；石圈 11 块 + 交叉木柴 6 根 + 炭床。\n- 踩坑：BufferGeometry 的位置数组必须与 CPU 端共用同一个 Float32Array 并传 BufferAttribute，用 Float32BufferAttribute 会复制数组导致 GPU 缓冲全 0 粒子不可见；贴图改内联 alpha 通道 DataTexture，避免 file:// 下跨域读图。\n- 产出：单文件离线 HTML，内联 Three.js r160，双击即用；构建源码在本地 campfire-maker/（template.html + build.mjs）。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "rock-maker-param-builder",
    "cat": "game",
    "title": "石头构造器：换种子凿程序化乱石，下载 GLB / 复制提示词给 AI",
    "summary": "纯几何零贴图的程序化乱石造物器：7 套预设 + 换种子 + 滑条实时预览，一次可散成一片石堆（合并 1 个 draw call），一键下载 GLB（顶点色内嵌）或复制给 AI 的运行时代码。",
    "tags": [
      "提示词",
      "免代码"
    ],
    "date": "2027-01-01",
    "content": "- 地址：https://yueshenye8.github.io/study/assets/game-kit/rock-maker.html （从场景组件库顶部横幅 / 左侧菜单 / 「程序化乱石」卡片进入）。本地副本：聊天目录 rock-maker.html。\n- 用法（不会写代码也行）：左侧选形态预设 → 点 🎲 换一块（换种子，同一「种子 + 参数」永远同一组石头）→ 拖 大小 / 压扁 / 拉长 / 棱角 / 块面 / 青苔 / 数量 / 散落半径，选 面数（低 20 / 中 80 / 高 180 面）与 石色（灰岩 #7c8177 / 青灰 #6f7f84 / 暖棕 #8f7a5e / 玄武黑 #4d5057 / 砂岩 #b09a78）→ 看中后点「⬇ 下载 GLB」或「📋 复制给 AI」。\n- 7 套预设：灰岩（默认）/ 扁平卵石 / 高瘦立石 / 大砾石（砂岩）/ 青苔石 / 乱石堆（9 块）/ 火山玄武石阵（6 块）。\n- 做法：new THREE.IcosahedronGeometry(1, detail) 正二十面体 → 按顶点位置采两倍频 3D 值噪声（hash3 + 三线性平滑 vnoise3）沿半径位移（幅度 rough、频率 lump）→ x×elong、y×flat → 非索引几何逐面算明暗（0.78~1.04，朝上更亮、底部压暗）→ 朝上的面按 (nrm.y+0.05)×噪声混青苔色 #5f7f3e（混合量 moss）→ 删 uv、computeVertexNormals 得逐面法线 → MeshStandardMaterial({vertexColors, flatShading, roughness 0.96})。\n- 一堆石头：每块用「种子 + 序号」各自凿（形状都不同），按种子随机散落（半径 radius 内 0.3~1.0 倍 sqrt 分布，大小 0.48~1.0 倍，随机 Y 旋转，下沉 0.2 倍高度），mergeGeometries 合并成 1 个 mesh = 1 个 draw call（9 块 720 面，生成约 40ms）。\n- 下载 GLB：顶点色 COLOR_0 内嵌、无贴图（零 images/textures），高归一化为 1 单位、基部 y=0、x/z 居中（与造树器 GLB 同一套规格，scale 即米数）；单块节点名 rock，一堆 rocks，材质名 rock，80 面单块约 13KB。\n- 复制给 AI：输出约 6000 字提示词 = 当前参数 + 可直接抄的 three.js 运行时代码（mulberry32 / hash3 / vnoise3 / makeRockGeometry / buildRockPile）+ GLB 规格 + 「【这次要用在哪】」占位行。\n- 踩坑：非索引几何逐顶点随机缩放会把共享棱角撕开出现裂缝，位移必须用按「位置」采样的连续噪声；面数实际是 20/80/180 面（IcosahedronGeometry detail 0/1/2 = 20×(detail+1)²）。\n- 为何不做贴图版：官方 rock1/2/3.glb 各约 290KB 写实岩石未采用，用户选了「只用程序化乱石」——零贴图、形状无限、体积极小。单文件离线 HTML 约 550KB（内联 three r180 + GLTFExporter），构建源码在本地 rockmaker/（index.html + app.js + build.mjs）。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "hyperframes-ai-video-html-render",
    "cat": "ai",
    "title": "HyperFrames：一句话让 AI 写 HTML 渲染视频的开源框架",
    "summary": "HeyGen 开源框架：一句话让智能体写 HTML 动效并逐帧渲染成 MP4，可逐帧改稿；适合信息类视频，不适合真人剧情。",
    "tags": [
      "AI视频剪辑",
      "开源工具"
    ],
    "date": "2027-01-01",
    "content": "- 定位：HeyGen 开源的 AI 视频编辑器/框架（Apache 2.0）：AI 智能体写 HTML/CSS/JS 动效网页，再用 Headless Chrome + FFmpeg 逐帧渲染成确定性 MP4，不是文生视频模型。\n- 入口：网页版 Studio / 桌面 App（Mac·Win·Linux，免费）；编码智能体+CLI：npx skills add heygen-com/hyperframes，hyperframes init → preview → render；Claude/ChatGPT/Grok 连接器（Beta）。\n- 改稿方式：一句话起项目后得到可编辑工程，可按帧下指令（“第8秒把产品放大”），Studio 里可点选/画圈/钉备注；支持按转录文字改视频、逐字字幕；约 450 个可复用组件；动画支持 GSAP/CSS/Lottie/Three.js。\n- 价格：引擎与本地渲染免费；Studio Free 一次性 2 万积分 + 每月 3 个 AI 片段；Pro $25/月含 2.5 万积分、Seedance 2.5 等模型与云端导出。\n- 适合图表、产品演示、教程、官网/文档/仓库转视频；不适合真人剧情、情绪口播、电影感运镜。\n- Windows 安装踩坑（v0.10.85 实测）：需 Node≥22.19 + FFmpeg；winget 装 FFmpeg 建软链接失败，可解压其缓存 zip 并手动加 PATH；Chrome 下载源不通时设 HYPERFRAMES_BROWSER_PATH 指向本机 chrome.exe；GitHub clone 被重置则技能包装不上；i7-8565U 渲染 10 秒 1080p 约 7.5 分钟，先用 --quality draft。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "game-scene-polish-9-prompts",
    "cat": "prompt",
    "title": "AI 游戏场景精修 10 招提示词：从构图到动态（含完整可复制提示词）",
    "summary": "AI 做的游戏场景太粗糙，可把改进拆成构图、倒角、光照、接触阴影、材质、水面、植被、色调、氛围、动态逐项下指令；每条附可直接复制给 AI 的完整提示词，光照改变最大。",
    "tags": [
      "AI游戏开发",
      "提示词"
    ],
    "date": "2027-01-01",
    "content": "- 来源：抖音「AI整活家」图文帖，用同一个 Godot 小庭院场景演示精修前后变化；原文标题 9 招，正文实际列了 10 条要点（水面单列）。核心方法：把要求拆开，逐步与 AI 对话逐项调整，最后按想要的风格取舍；作者认为光照带来的改变最大。\n- 用法：一次只发一条，改完截图对比再进下一条；推荐顺序 ①→②→③→④⑤→⑥⑦→⑧⑨→⑩；<> 处按自己场景替换；Three.js 场景同样适用，把节点/灯光名换成对应物体即可。\n\n【总控（先发，每轮生效）】\n接下来我会逐条让你精修当前场景。每一轮只改我指定的那一项，不要顺带改别的；改完列出你改了哪些节点、用了什么参数，并保证项目仍能运行。\n\n【① 构图】\n优化当前场景的构图，只改镜头和物体摆放：1. 把主体（<主建筑/角色>）放到画面视觉中心或三分线交点；2. 删掉或移开挡住主体、伸进前景的杂物；3. 用道路、栅栏、光影做引导线指向主体；4. 保证前景、中景、远景三层都有内容；5. 默认镜头改成略俯视的 45° 斜角，FOV 55~60，不要正对平面。改完说明镜头位置和各物体调整。\n\n【② 造型（倒角）】\n给场景里所有硬边物体的棱角加倒角，不保留锋利直角：建筑、围栏、石台等大件倒角 0.03~0.08m，小物件 0.01~0.03m；用倒角网格或 Bevel 处理，段数 1~2 即可，别让面数暴涨；倒角后边缘要能接到高光、看起来有体积感。列出每个物体改了哪种倒角。\n\n【③ 光照】\n重新布置灯光，只改灯光和阴影：1. 设置一个明确的主光（DirectionalLight），方向固定（如左前上方 45° 照下）、色温偏暖、强度充足；2. 所有物体的阴影方向必须与主光一致；3. 压低环境光/半球光，能看清暗部细节但保留明暗对比，不要把暗部全照亮；4. 阴影边缘开启柔和；5. 暗部加一点冷色环境光。改完给出各灯光参数。\n\n【④ 接触（阴影）】\n给场景加接触阴影，消除物体漂浮感：1. 所有与地面接触的物体（建筑、石头、树、道具）底部加一圈贴地柔和暗斑，或开启 SSAO；2. 物体叠放处（箱子放桌上、石头压石头）加缝隙暗部；3. 阴影贴近接触点、颜色深但边缘柔和，不要做成大面积黑圈。告诉我开了哪些开关或加了哪些节点。\n\n【⑤ 材质】\n区分并提升材质质感，只改材质参数：1. 石头、木头、砖墙用高粗糙度 0.8~0.95，几乎不反光；2. 金属、陶瓷、玻璃用低粗糙度 0.1~0.35，高光反射明显；3. 布料、植被哑光；4. 每个材质加一点粗糙度/颜色噪声变化，避免纯色平板；5. 反照率饱和度不超过 0.8。逐物体列出粗糙度、金属度、反射参数。\n\n【⑥ 水面】\n优化场景中的水面，只改水体：1. 加细碎波纹（法线扰动或着色器噪声），带缓慢流动动画；2. 反射天空和周围物体（反射探针/平面反射/着色器反射，选引擎里成本最低的方案）；3. 水岸交界做柔和过渡：岸边一圈湿润暗边，浅水区半透明能看到水底，深水区颜色加深；4. 波纹幅度别太大，保持自然。给出实现方式和参数。\n\n【⑦ 环境（植被）】\n优化场景里的植被摆放，只改植被：1. 所有树、草、灌木风格统一（同一套贴图、配色、比例）；2. 每棵植物的大小、旋转、颜色有 ±15% 随机变化，随机种子固定可复现；3. 摆放拉开疏密节奏：大簇、小簇、单株混合，不要均匀铺满；4. 画面边缘和角落适当留白；5. 不让植被挡住主体和道路。说明改动和数量。\n\n【⑧ 色调】\n统一当前场景的整体色调，只改颜色与后期：1. 亮部偏暖、暗部偏冷（或整体偏 <主色调>）；2. 压低杂乱的高饱和色，收敛到统一饱和度；3. 定一个主色 + 1~2 个点缀色，其余颜色向主色靠拢；4. 可加轻微颜色分级/调色；5. 改完各物体颜色要互相协调、不刺眼。列出改了哪些颜色。\n\n【⑨ 氛围】\n提升场景的氛围感，只加氛围元素：1. 加远景雾或大气透视，越远越淡越偏天空色，拉开前后层次；2. 在视觉重点处补局部光（窗内暖光、灯笼、路灯、光斑），形成明暗焦点；3. 可加少量空气粒子（尘埃、薄雾片），要轻；4. 不要给整个画面加半透明蒙层导致发灰。给出雾参数和局部光位置。\n\n【⑩ 动态】\n给场景加克制的动态效果：1. 树叶、草轻微摆动，幅度小、频率慢（风动着色器或 AnimationPlayer）；2. 水面缓慢流动、光斑轻微晃动；3. 可加 1~2 个环境动态点缀（飘落树叶、飞鸟、炊烟）；4. 幅度小、节奏慢，不抢主体注意力；5. 目标设备（荣耀平板 10 横屏）保持 ≥55fps，并留一键关闭的开关。给出动画参数。\n\n【收尾】\n以上改动以整体风格统一为先，如果某一项和场景风格冲突，按风格统一取舍并告诉我原因。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "interactive-3d-city-sandbox-open-source",
    "cat": "game",
    "title": "Kyrie 的 3D 城市沙盘开源：Three.js 单文件离线看深沪杭穗",
    "summary": "KyrieAI-Lab 开源的可交互 3D 城市沙盘：Three.js 0.174 + esbuild 打成单个离线 HTML，四城 42 座可编辑地标，AGPL-3.0。",
    "tags": [
      "Three.js",
      "单文件HTML",
      "开源工具"
    ],
    "date": "2027-01-01",
    "content": "- 仓库：https://github.com/KyrieAI-Lab/interactive-3d-city-sandbox （作者 Kyrie 的 AI 实验室，AGPL-3.0-only）；抖音视频「3D城市沙盘作品全部开源啦」指的就是它：视频时开源深圳/上海/杭州，main 分支后加了广州。\n- 离线包（v1.0.0 三城，208MB）：https://github.com/KyrieAI-Lab/interactive-3d-city-sandbox/releases/download/v1.0.0/three-city-sandbox-offline-v1.0.0.zip ，解压双击 city-sandbox.html，用支持 WebGL2 的 Chrome/Edge 离线打开；左上角切城市，右上角切日景/夜景灯光秀。\n- 技术栈：Three.js 0.174.0 + esbuild 0.25 打成 IIFE 内联进单个 HTML（离线版约 283MB），Node≥20：npm ci && npm run build → dist/city-sandbox.html；纯前端无框架、无后端。\n- 内容：深圳南山、上海浦东+外滩、杭州西湖+钱塘江、广州白云山+珠江新城四个场景，共 42 座可单独编辑地标（Blender 建模 GLB，gzip+base64 内嵌；另有 597MB Blender 工程包）。\n- 数据：OpenStreetMap（ODbL）、Copernicus Sentinel-2 影像、Copernicus DEM GLO-30、ESA WorldCover、CNBH-10m/CMAB 建筑高度、AWS Terrain Tiles；地标参考 Wikimedia Commons 照片，Poly Haven CC0 材质。\n- 本地副本（2027-01-01 下载，SHA-256 校验通过）：聊天目录 new-chat-9\\city-sandbox\\，含 三城沙盘离线包-v1.0.0\\city-sandbox.html、interactive-3d-city-sandbox-main\\ 源码、两个 zip 和 SHA256SUMS.txt。\n- 注意：原创程序为 AGPL-3.0-only，分发或改后对外提供网络服务须开源；保留 THIRD_PARTY_NOTICES.md 署名。",
    "updatedAt": "2027-01-01"
  },
  {
    "id": "openfilm-ai-video-agent",
    "cat": "ai",
    "title": "OpenFilm：开源的 AI 视频智能体（AI 写片 + 人可手改）",
    "summary": "MIT 开源 AI 视频智能体：智能体把片子写成 film.html 网页，本地 Studio 可手改时间线，免费渲染最高 4K，可导出 PR/达芬奇。",
    "tags": [
      "AI视频剪辑",
      "开源工具",
      "Codex"
    ],
    "date": "2027-01-02",
    "content": "- 是什么：github.com/openfilm/openfilm，MIT 开源的 AI 视频智能体（2026-10-04 建仓，12-30 约 1.2 万 Star，当前 0.6.1，官网 openfilm.dev 有中文版）。把 Claude Code、Codex、Cursor、Qwen Code、DeepSeek 等任何能跑命令的编程智能体变成剪辑师。\n- 原理：一部片 = 一个文件夹 + film.html（按轨道摆片段/文字/字幕/配音/音乐，CSS 排版）；每个镜头是一个网页，暴露 frame(t) 函数，同一 t 永远画出同一帧（确定性），可用 CSS/SVG/Canvas/WebGL/three.js，不依赖 Remotion、HyperFrames；并行渲染最高 4K（--4k/--blur/--alpha）。\n- 人机协作：本地 Studio（Chrome/Edge）四个编辑器——Screening（全屏点哪改哪）、Edit（多轨时间线）、Canvas（画布规划）、Color（色轮+示波器+LUT）；圈选/点选让智能体改，手改存入 overrides，智能体重写代码不覆盖；时间线可导出 Final Cut Pro / Premiere / DaVinci Resolve。\n- 安装：桌面版（macOS/Windows，自带 ffmpeg、浏览器、内置智能体，可接自己的 Codex/Claude Code）；或 npx skills add openfilm/openfilm（需 Node 22.2+、ffmpeg）；或 npx -y openfilm@latest；或 MCP 接入。命令：openfilm open / film look（抽帧自检缺图、裁字、字体）/ film render / film export / film history / doctor。\n- 费用与边界：剪辑、渲染、本机转文字与抠图免费、不用账号；生成配音/音乐/图片/视频要自备 key（ElevenLabs、OpenAI、Google、fal，也有豆包/火山）或 OpenFilm 积分；桌面内置智能体走 OpenFilm 余额，接自己的 Codex 只耗 Codex 额度。素材本地链接不复制。项目年轻日更；内置智能体以用户身份直接跑命令，不逐条确认。\n- 与 HyperFrames 对比：同为「AI 写网页→逐帧渲染 MP4」。OpenFilm 偏本地 + 手动精修（MIT、四编辑器、导出专业剪辑软件）；HyperFrames（HeyGen，Apache 2.0）偏托管 Studio + 约 450 个现成组件 + Free/Pro $25 月费，可并存互补。\n- 抖音视频（尔东陈述，109 秒）演示：一句话改片（开头再抓人、节奏快但别让人感觉快、横版改竖版、再来十个版本）；可不给素材直接「许愿」；Chat/Studio 双模式；可并行 10 个项目；该期视频本身即用 OpenFilm 制作。",
    "updatedAt": "2027-01-02"
  },
  {
    "id": "opengame-gui-mcp-game-ui-references",
    "cat": "ai",
    "title": "OpenGame GUI MCP：1.5万张 AI 重绘游戏 UI 参考，免 Key 接入",
    "summary": "免 API Key 的游戏界面参考库 MCP：按风格锁定同一套 5~15 屏参考再设计 UI，治 AI 的网页味；图是 AI 重绘非真实截图，别照搬商用。",
    "tags": [
      "AI游戏开发",
      "Codex"
    ],
    "date": "2027-01-02",
    "content": "- 是什么：OpenGame 的 Game UI Database，免费游戏界面参考库，15,112 张 1920×1080 屏幕、1,574 套（每套 5~15 屏同一风格，涵盖主菜单/背包/技能树/HUD/设置等 29 种屏幕类型，8 大类），另有 1,574 段 6 秒玩法片段。\n- 接入（免 API Key、免账号）：远程 Streamable HTTP MCP，地址 https://gui.opengame.io/mcp 。Codex 在 ~/.codex/config.toml 加 [mcp_servers.opengame-gui] 和 url = \"https://gui.opengame.io/mcp\"；Claude Code 用 claude mcp add --transport http opengame-gui https://gui.opengame.io/mcp；Codex CLI 用 codex mcp add opengame-gui --url https://gui.opengame.io/mcp。2027-01-02 已装进本机 Codex 桌面版，实测 initialize 成功、7 个工具：search_screens / search_sets / get_set / get_screen / get_gameplay_video / list_types / get_my_library。\n- 推荐用法：让 AI 先 search_sets 锁同一套风格 → get_screen 看图 → 拆 5 个维度（布局结构、字体规范、图标质感、色彩方案、信息层级）→ 再出自己游戏的 UI；不要东拼西凑不同游戏的界面，否则主菜单/背包/技能树风格会乱。\n- 踩坑与边界：所有图是 AI（Nano Banana 2）按已发售游戏风格重绘的概念图，不是真实游戏截图；与原版 Game UI Database（2,050 款游戏 81,021 屏）存在抓取重绘争议；适合找风格方向，别当真实竞品截图精学，别照搬商用。\n- 来源：抖音「深深聊玩法」视频《AI做游戏必备的4套MCP工具》第 3 个推荐（另三套为 Blender MCP、Unity MCP、Godot MCP）。",
    "updatedAt": "2027-01-02"
  },
  {
    "id": "swarm-video-skill-multi-cursor",
    "cat": "ai",
    "title": "swarm-video-skill：给成片套上多鼠标蜂群剪辑演示",
    "summary": "把成片放进播放器，28 只彩色光标+11 轨时间线在剪辑工作区分工演出；一条命令输出 1080p60 成片与可编辑 Remotion 工程。",
    "tags": [
      "AI视频剪辑",
      "开源工具"
    ],
    "date": "2027-01-02",
    "content": "## 一、它是什么：给成片套一层「多鼠标协作剪辑」外壳\n\n> 一句话记住：**中央播放器是你的片子，周围的光标、时间线、波形全是动画**——看起来像几十个 AI 鼠标在协同帮你剪片。\n\n- **它不是什么**：不是视频生成模型，也不是剪辑工具，而是一个**特效技能**，给已剪好的成片套一层「多鼠标协作剪辑」演出外壳：播放器里放真成片，时间线上是演给你看的。\n- **作者与许可**：GitHub `currenttime/swarm-video-skill`，MIT，Python + Remotion 4.0.544。\n- **输入**：任意 `mp4 / mov`，**至少 2 秒**，横版竖版方形都吃；可选加料——一张你自己的剪辑软件界面截图，或一段真实工作区录屏。\n- **加工**：复制内置 Remotion 工程 → 从同一条片抽缩略图 → 按事件编排 **28 只光标**与 **11 条轨道**的点击节奏 → Chromium 逐帧渲出透明动效 → FFmpeg 叠回原片。\n- **输出**：`swarm-video.mp4`（1920×1080 / 60fps / 静音）+ 可二次编辑的 Remotion 工程 + 16 项质检报告 + 逐帧透明动效 PNG。\n\n## 二、成片长这样（本机真实渲染）\n\n> 输入：星瞰中国 10 秒竖版宣传片（1080×1920） → 输出：1920×1080 · 60 fps · 10.0 s · 6.77 MB · 静音\n\n**看片时盯这 4 件事**\n\n- **中央播放器**：原片等比缩放补边，不裁切、不遮挡，光标被禁止进入保护区。\n- **四区分工**：左上素材卡、左下工具卡、右侧参数滑杆、下方 11 条轨道，不同颜色的光标错峰行动。\n- **点击 → 反馈**：卡片高亮 → 工具被点 → 片段落轨，「点」与「落」严格同步，质检项 `click_reveal_sync` 专门验它。\n- **时间线从空白长出来**：缩略图取自同一条成片，轨道、波形、光标轨迹均为生成动画。\n- **四格抽帧检查图**（`checks/contact-sheet.jpg`）：0s 光标刚进入素材区 → 2.5s 时间线炸开 → 5s 十轨铺满 → 8.98s 收尾标题帧。\n\n## 三、画面解剖：一块工作区，五个战区\n\n| 战区 | 位置 | 演什么 |\n| --- | --- | --- |\n| 素材区 | 左上 Media bin | 三张素材卡（Sequence 01 / Source clip / Output preview）+ 4 张 Lane 卡；一组光标点选素材，被点中的卡片高亮 |\n| 工作区 | 左下 Workspace bin | 工具栏与工作区切换，另一组光标在这里点工具，制造「分工」而不是「乱点」 |\n| 播放器 · 保护区 | 中央 | 你的成片等比播放、缩放补边不裁切；动画与光标都被排除在这块矩形之外 |\n| 参数区 | 右侧 Inspector | Frame / Scale / Position / Opacity / Blend 五条滑杆 + 曲线监视器，光标点参数时数值与滑杆随之变化 |\n| 时间线 · 11 轨 | 底部 | 从完全空白开始，片段严格在对应点击之后才出现，缩略图、波形、刻度一起长出来，最后铺满整条时间线 |\n\n- 质检会逐帧验证三件事：光标没有遮挡中央播放器、各面板都有光标活动、点击与落轨同步。\n\n## 四、三套皮肤，两种进阶玩法\n\n### 三套内置模板（`--template`）\n\n- `cut` 剪辑工作区（安装包默认）：素材 bin + Lane 卡 + 曲线监视器，深色 CUT ROOM 界面，适合大多数成片——本次成片与实战案例用的就是它。\n- `composite` 合成工作区：右下多一块图层面板，更像 After Effects 的合成台，适合特效感强的片子。\n- `color` 调色工作区：右侧换成调色控件与示波区，适合风景、人文、画面类成片。\n\n### 换成你自己的软件界面\n\n- 给一张剪映 / AE / 达芬奇的静态界面截图，用 0..1 归一化坐标标出播放器与时间线（可选再标素材区、工作区、参数区、播放控制区）。\n- 硬约束：播放器与时间线**不重叠**；时间线至少占画面**宽 40%、高 16%**。\n- 配一次写进 `~/.config/swarm-video-skill/workspace.json`，以后每次只传成片：`--workspace-image workspace.png --layout layout.json`\n\n### 拿真实工作区录屏来改\n\n- 输入一段真实剪辑软件的工作区录屏，默认 5 倍速、静音处理；先用 `--analyze-only` 抽出三帧并画出布局框，确认播放器与各面板位置，再正式渲染：`--recording --analyze-only` → `--recording --layout 录屏布局.json`。\n- 仓库自带作者的剪映工作区截图与配套坐标，可以直接套。\n\n## 五、上手五步，一条命令出片\n\n- 环境门槛：Python ≥3.11（本机 3.13）· Node ≥22.13 + npm（本机 22.23.2）· FFmpeg/ffprobe · numpy · Pillow；Remotion 4.0.544 + React 19.3.1 已 pin 死。\n- 缺 4 个 Remotion 指导技能（best-practices / create / markup / render）时自检只提示 missing，**预置工程照样能渲染**。\n\n1. **环境自检**：`python <技能目录>/scripts/check_skills.py --json`，检查智能体技能与运行环境。\n2. **安装技能**：`git clone --depth 1 https://github.com/currenttime/swarm-video-skill.git ~/.agents/skills/swarm-video-skill`。本机已装进 `~/.agents/skills/swarm-video-skill`。\n3. **准备输入**：一条剪好的成片（≥2 秒）；第一次运行需要联网，脚本自动装 245 个 npm 包并下载 Chrome Headless Shell。建议先切前 3 秒试个小的（90 帧，很快）。\n4. **一条命令正式渲染**：`python <技能目录>/scripts/run.py \"成片.mp4\" --output D:\\work\\full-10s`。脚本自动完成：分析布局 → 复制工程 → 抽缩略图 → 编排事件 → npm ci → 逐帧渲染 600 帧透明动效 → FFmpeg 合成 → 全项校验 → 输出抽帧检查图，全程无人干预。\n5. **验收并拿走成品**：先看 `checks/report.json` 是否 `all_pass`，再扫一眼 `contact-sheet.jpg` 四格抽查图；交付 `swarm-video.mp4` 与 `project/`。想继续改就打开工程：`OPEN-STUDIO.cmd` 一键起预览，或 `cd project && npm ci && npm run dev`，`npm run render` 重渲染。\n\n### 常用命令变体\n\n```\n# 冒烟：先切前 3 秒跑 90 帧\npython <技能目录>/scripts/run.py \"成片.mp4\" --start 0 --end 3 --fps 30 --output D:\\work\\test-3s\n\n# 换皮 / 录屏 / 单段\npython scripts/run.py \"成片.mp4\" --template color\npython scripts/run.py \"成片.mp4\" --workspace-image workspace.png --layout layout.json\npython scripts/run.py \"录屏.mp4\" --recording --layout docs/jianying-layout.json\n```\n\n## 六、参数速查表（来自 scripts/run.py 的 argparse）\n\n| 参数 | 取值 / 默认 | 作用 |\n| --- | --- | --- |\n| `video` | 必填 | 输入成片路径，至少 2 秒（按解码帧时间计算） |\n| `--output` | 默认：输入视频旁新时间戳目录 | 指定输出目录；目录必须为空，拒绝覆盖已有结果 |\n| `--speed` | 成片 1 / 录屏 5 | 压缩输出时长，范围 0.1–50，越大出片越快越短 |\n| `--fps` | 60 | 输出帧率，范围 12–120 |\n| `--template` | cut · composite · color | 三套内置静态工作区；与 `--workspace-image` 互斥 |\n| `--workspace-image` | — | 自定义界面截图（剪映 / AE / 达芬奇等） |\n| `--layout` | — | 布局 JSON：player、timeline 及可选 media / controls / inspector / transport，坐标 0..1 归一化 |\n| `--labels` | generic · models | 素材区卡片标签风格（models 更像模型列表） |\n| `--start / --end` | 0 / 片尾 | 只取成片中的一段，秒，相对首帧 |\n| `--recording` | 关 | 改为处理真实工作区录屏（默认 5 倍速静音），与静态模板互斥 |\n| `--analyze-only` | 关 | 只做抽帧与布局分析，输出 checks/ 后停止，适合先校坐标 |\n| `--prepare-only` | 关 | 只准备工程与素材，不装依赖、不渲染 |\n| `--concurrency` | 4 | 渲染并发，1–32，核多可调高 |\n| `--ffmpeg / --ffprobe / --browser` | 自动查找 | 手动指定可执行文件；浏览器也可用环境变量 REMOTION_BROWSER_EXECUTABLE |\n\n## 七、一次运行，拿到四样东西\n\n| 产物 | 是什么 |\n| --- | --- |\n| MP4 · `swarm-video.mp4` | 带工作区背景与时间线动效的演示视频：1920×1080、默认 60fps、H.264 crf16、无音轨 |\n| PRJ · `project/` | 完整可编辑 Remotion 工程（React + TypeScript）：`npm run dev` 实时预览、`npm run render` 重渲染，光标轨迹、配色、文案都在源码里 |\n| QA · `checks/` | `report.json`（16 项自动校验）、`contact-sheet.jpg`（四格抽帧）、`layout.jpg`（分区框校验图）、`events.json / media.json`（事件与媒体元数据） |\n| PNG · `overlay/` | 逐帧透明 PNG 序列（element-0001.png …），可脱离原片，单独叠到你自己的剪辑工程或 HyperFrames 片头里 |\n\n## 八、实战案例：拿《星瞰中国》真跑了一遍\n\n- **时间 / 机器**：2027-01-02，i7-8565U（4C8T）/ 16 GB / Windows，测试机同时开着多个任务，仍全程无人值守。\n- **输入**：1 月 1 日做的《星瞰中国》10 秒竖版信息流成片（1080×1920、30fps、带旁白配乐）。\n- **输出**：16:9 的 1080p 成片——1920×1080 · 10.0s · 60fps · H.264 crf16 · 无音轨 · 6.77 MB。你的片子被放进中央播放器，四周 28 只光标和 11 条轨道把它「重新剪了一遍」。\n\n| 指标 | 实测数值 |\n| --- | --- |\n| 透明动效帧 | 600 帧 |\n| 质检 | 16 项全过（`all_pass=True`，frames=600，fps=60，dims=1920x1080，dur=10） |\n| 冷启动成本 | 245 个 npm 包（约 2 分钟）+ 131.1 MB Chrome Headless Shell |\n| 冒烟测试 | 3s × 30fps = 90 帧先跑通全链路 |\n| 工程文件 | 45 个文件 · 8.5 MB |\n| 全流程 | 1 条命令 · 无人值守 |\n\n- **真实运行日志（节选）**：`ANALYZING` → `PREPARING PLAYER, WORKSPACE AND THUMBNAILS` → `INSTALLING PINNED RENDERER DEPENDENCIES: added 245 packages in 2m` → `RENDERING: Downloading Chrome Headless Shell 131.1 Mb` → `FRAMES 1/600 … 600/600` → `OVERLAY COMPLETE` → `COMPOSITING` → `VERIFYING` → `DONE ...\\swarm-video.mp4`。\n- **三条经验**：① 先冒烟 90 帧再全量 600 帧，避免直接长跑踩坑；② 冷启动耗时以分钟计，依赖和浏览器会缓存，第二次起只剩渲染与合成；③ 4 核低压 U 也能一条命令跑完 1080p 600 帧透明动效 + 合成 + 校验。\n- **成片节奏**：0.2s 光标落进素材区挑片 → 2.6s 时间线第一波片段炸开 → 5.2s 多轨铺满一半 → 9.2s 停在《星瞰中国》标题帧、时间线全满收尾。\n- **交付目录** `swarm-video-试用/`：成片 `星瞰中国竖版10秒-多鼠标蜂群版.mp4`（6.77 MB）、四格抽帧预览图、检查报告（16 项全 pass）、可编辑 Remotion 工程（`src/` 里的 Swarm.tsx · Workbench.tsx，`public/` 里的 player.mp4 · thumbs/ ×28，`render.mjs`、`package.json`）。\n\n## 九、边界与注意：这些事它不会替你干\n\n- **时间线是「演」的**：光标轨迹、轨道、波形、缩略图落点全部是生成动画，不是真实操作录屏；只有播放器里那部分是你的真成片。\n- **不管字幕和配乐**：成片输出无音轨、无字幕、无 BGM，原片配音配乐不会带过来，需后期再合。\n- **输入有门槛**：成片至少 2 秒；输出目录必须为空，否则直接报错拒绝覆盖；录屏模式要求 ≥640×360 且宽高为偶数。\n- **只会「剪辑工作区」一种布景**：抖音视频里「光标在 Blender 3D 场景里建模」是作者另写的版本，原版装不上，要自己改 Remotion 工程或另做 overlay 动画。\n- **换界面要标坐标**：自己的截图需给 player / timeline 归一化矩形，两者不能重叠、时间线不小于宽 40% 高 16%；录屏还要先 `--analyze-only` 校一遍。\n- **首次必须联网**：冷启动装 245 个依赖包、下载 131.1 MB Chromium；自检会报 4 个 Remotion 指导技能缺失（只影响改工程，不影响渲染）。\n\n## 十、下一步，四个可玩方向\n\n1. **换剪映界面**：给一张剪映 / AE 界面截图，配好坐标，让它看起来「真的像在剪映里剪」。\n2. **跑横版长片**：拿 68 秒横版《星瞰中国》或篝火构造器宣传片跑完整版，用时更久但更有排面。\n3. **改工程换风格**：改配色、标题、光标数量、时间线密度——源码在 `project/src`，改完一条命令重渲染。\n4. **只要透明动效**：取 `overlay/` 的 600 帧透明 PNG，叠到 HyperFrames 工程里做片头包装。\n\n---\n\n- 仓库：github.com/currenttime/swarm-video-skill （MIT License · 作者 currenttime）\n- 原版互动图解页（内嵌实测成片、可悬停画面解剖、模板切换预览）：见本条目顶部入口卡",
    "page": "https://4mk0gxw1hf010.doubao.link/app/app_17n0fwb5bgf",
    "pageTitle": "打开原版互动图解页（含实测成片 · 画面解剖 · 模板预览）",
    "pageDesc": "10 个板块：定位、成片演示、画面解剖悬停联动、三套模板、五步流程、参数表、实战案例、边界与下一步",
    "updatedAt": "2027-01-02"
  },
  {
    "id": "xingkan-china-hyperframes-promo-index",
    "cat": "ai",
    "title": "星瞰中国宣传片 index.html：8 场 HyperFrames 合成与换声重渲",
    "summary": "52.8 秒 1080p 宣传片根合成：8 个场景宿主 + 普通话旁白与原创配乐，附一键换声、重渲染脚本和 Windows 踩坑。",
    "tags": [
      "AI视频剪辑",
      "HyperFrames",
      "星瞰中国",
      "旁白配音"
    ],
    "date": "2027-01-02",
    "content": "<div class=\"callout info\"><p><strong>文件：</strong>本地 <code>D:/WorkBuddy/2027-01-01-21-35-43/xingkan-promo/index.html</code>，HyperFrames 0.10.85 根合成，<code>data-duration=\"52.8\"</code>、1920×1080 @ 30 fps；用 <code>data-composition-src</code> 挂 8 个场景，根音轨为 <code>assets/audio/soundtrack.wav</code>。成片 <code>out/xingkan-china-promo-1080p.mp4</code>：52.8 s / 1920×1080 / H.264+AAC / 75.98 MB / −13.9 LUFS。</p></div>\n<h2>八场时间轴</h2>\n<table><thead><tr><th>场景</th><th>时间</th><th>内容</th></tr></thead><tbody>\n<tr><td>s1-ignite</td><td>0–7.2 s</td><td>星空 + 虹膜开图 + 钩子文案</td></tr>\n<tr><td>s2-numbers</td><td>7.2–14.4 s</td><td>34 省 / 150 城 / 388 名人故事 / 2917 词条计数</td></tr>\n<tr><td>s3-reveal</td><td>14.4–19.2 s</td><td>品牌徽标 + 星瞰中国 · 人文风物图鉴</td></tr>\n<tr><td>s4-province</td><td>19.2–26.4 s</td><td>光标点湖南 → 涟漪 → 缩放穿门 → 省图字幕</td></tr>\n<tr><td>s5-city</td><td>26.4–36.0 s</td><td>点张家界 → 城市卡片 2× 特写 + 三张实名注解</td></tr>\n<tr><td>s6-montage</td><td>36.0–40.8 s</td><td>八省快切，每 0.6 s 一省，与鼓点、省名配音对齐</td></tr>\n<tr><td>s7-claim</td><td>40.8–46.8 s</td><td>一图在手，山河皆可寻访（金字流光）</td></tr>\n<tr><td>s8-endcard</td><td>46.8–52.8 s</td><td>品牌落版 + 三卖点胶囊 + CTA</td></tr>\n</tbody></table>\n<h2>写法约定</h2>\n<ul><li>每场是独立子合成 <code>compositions/sX.html</code>，内部 <code>data-start/data-duration</code> 相对本场；所有动画走 GSAP 暂停时间线并注册 <code>window.__timelines[\"sX\"]</code>。</li>\n<li>计数用对象 + <code>onUpdate</code>，不用 <code>Date.now()</code> / <code>Math.random()</code>；字幕容器标 <code>data-track-kind=\"captions\"</code>，装饰层标 <code>data-layout-ignore</code>，大标题标 <code>data-layout-allow-overflow</code>。</li>\n<li>截图由 Playwright + Edge 在 dsf=2 下从真实看板采 3840×2160，在 1080p 合成中缩小即 2× 超采样；点击点坐标用 <code>tools/probe_coords.py</code> 实测。</li></ul>\n<h2>声音与常用命令</h2>\n<ul><li>旁白：edge-tts 微软普通话男声 <code>zh-CN-YunjianNeural</code>（rate −4%、pitch −2 Hz），8 句正文 + 8 个省名单词；首版用本地 Kokoro <code>zm_yunyang</code> 带口音、ASR 几乎全错，已弃用。试听页 <code>qa/voice-preview/index.html</code> 可对比云健/云扬/云希等 8 个可用音色。</li>\n<li>配乐与音效：<code>tools/make_music.py</code> 用 numpy 程序化合成 100 BPM 八段制式（古筝/钢琴/太鼓/riser/impact）；<code>tools/mix_audio.py</code> 做旁白对齐、侧链闪避（常规压 62%、快切压 42%）与 loudnorm。</li>\n<li><code>bash tools/rebuild.sh --lint</code> 快速校验，<code>bash tools/rebuild.sh</code> 重渲染（约 6–10 分钟）；<code>bash tools/switch_voice.sh zh-CN-YunyangNeural yunyang -4% -2Hz</code> 一键换声 → 重混 → 渲染。换声后句内停顿变化，s3 字幕擦入与 s8 落版 CTA 需微调 0.2–0.4 s。</li></ul>\n<h2>Windows 踩坑</h2>\n<div class=\"callout warn\"><p><strong>渲染：</strong>必须显式设 <code>HYPERFRAMES_BROWSER_PATH</code> 指向本机 chrome.exe，否则会去下载 chrome-headless-shell 卡住；C 盘剩余 &lt;1 GB 时渲染报 <code>Low disk space</code>，把 <code>TMP/TEMP/TMPDIR</code> 指到 D 盘即可；上述脚本已自动处理。<br><strong>旁白：</strong>edge-tts 前必须清空 <code>HTTP_PROXY/HTTPS_PROXY/ALL_PROXY</code>，否则本地代理对微软端点返回 400。</p></div>",
    "updatedAt": "2027-01-02"
  },
  {
    "id": "sculta-3d-props-pipeline",
    "cat": "game",
    "title": "Sculta：2MB 本地 3D 建模引擎，一句话做写实道具接 Three.js",
    "summary": "面向 AI Agent 的开源建模引擎：npx sculta-3d 真几何水密建模出 GLB，配程序化 PBR 材质与零依赖 props-kit.js，直接接 Three.js。",
    "tags": [
      "Three.js",
      "开源工具",
      "单文件HTML",
      "AI游戏开发"
    ],
    "date": "2027-01-02",
    "content": "## 是什么\n\n- 仓库 [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta)，MIT（早期 GPL 后改 MIT），2026-12-02 建仓；2027-01-02 实测 44,049 star / 3,404 fork。抖音「AI指挥官Felix：不到 2MB 我们给 AI 重做 Blender」说的就是它。\n- 定位：**给 AI Agent 用的参数化硬表面建模引擎**，不是 Blender 替代品。没有 GUI，纯 CLI / MCP / WASM，零 GPU 依赖；`npx -y sculta-3d`（npm 包 0.6.0，WASM 原生 4.1MB）单件出模 0.3~0.8 秒。\n- 真本事：语义选择器（`top_rim` / `vertical` / `all` 代替面索引）、严格水密校验 + 事务回滚（失败自动退回上一步）、精简文本观测、200k 面/部件上限。\n- 适用：箱体、柱件、灯具、管道、机械/建筑零件等硬表面；不适合有机造型（动物、人物、树叶）。\n\n## 怎么用\n\n```powershell\nnpx -y sculta-3d eval --scene --strict --critique --profile visual --view iso --size 1024 --out glb/crate.glb --render preview/crate.png src/crate.sculta\nnpx -y sculta-3d spec --topic patterns   # 语法：patterns|deform|curves|uv|remesh|scene|stdlib\nnpx -y sculta-3d inspect glb/crate.glb   # 查面数/材质/节点\n```\n\n- 源文件 `.sculta`：Z-up、米、底面 z=0；导出 GLB 自动转 Y-up、底面 y=0，摆地面即用。\n- 退出码 3 = 严格水密校验失败，必须修。\n- 语法坑：**没有 `for` 语句**（全改列表推导）、**不支持链式赋值**、`union()` 只吃列表、**没有 `fillet()`**（用 `bevel(vertical|top_rim|all, w, segs=)`）、`_` 开头变量是局部不导出；图元 `box / cyl / pipe / cone / sphere / torus / revolve / loft`，重复件用 `inst()`，平滑 `smooth(angle)`。\n\n## 质感怎么来（关键认知）\n\n- **GLB 里只有 POSITION + NORMAL，没有 UV、没有贴图**，直接用 GLTFLoader 读出来是灰模。\n- 写实质感 = 导出后在 Three.js 侧叠：程序化 PBR 贴图（木纹 / 铸铁 / 锈蚀 / 黄铜 / 石材 / 麻绳，Canvas 现画 map+roughnessMap+bumpMap）+ 盒式 UV（按法线主轴投影，按材质给缩放 wood 1.1 / iron 2.3 / brass 3.6 / rope 15…）+ 环境球 IBL + ACES 色调（exposure 1.12）+ PCFSoft 阴影。\n- 金属 baseColor 别压太暗（`iron_forged 0xaab1b9`、`cast_iron 0x9aa1a8`、`iron_green 0xb9cbbf` 是调好的值），灯笼玻璃用 `MeshPhysicalMaterial` transmission，灯芯 emissive + 点光 + 加法光晕 Sprite。\n\n## 接入 Three.js（零依赖，word-isle 这种单文件离线页也能用）\n\n- 单文件离线页只有全局 `THREE`、没 GLTFLoader：用打包好的 **`props-kit.js`**（2MB，内联 4 个 GLB base64 + 100 行解析器 + 11 种程序化 PBR 材质 + boxUV）。\n\n```js\nIsleProps.init({ three: THREE, renderer: renderer, scene: scene }); // ACES + 日光环境球\nvar crate = IsleProps.build('crate');   // 'crate' | 'manhole' | 'fence' | 'lamp'\ncrate.position.set(-1.35, 0, 0.55); scene.add(crate);\n```\n\n- 灯自带 `PointLight(0xffb35c, 5.5, 4.2, 2.0)` + 光晕，挂在 y≈1.643；`IsleProps.build('lamp', { lights:false })` 可关；`IsleProps.contactShadow(size)` 垫地面接触影。\n- 常规项目有 GLTFLoader 也可直接 load `glb/*.glb`，再按材质名替换材质（`wood_oak / iron_forged / iron_green / cast_iron / cast_iron_rust / iron_rust / brass_worn / hemp_rope / stone_plinth / lamp_glass / bulb_warm`）。\n\n## 本次产出与复用\n\n- 4 件道具：`crate`（0.82m 木箱 11.6k 面）、`manhole`（Ø1.07m 铸铁井盖 7.9k）、`fence_post`（1.31m 栅栏柱 4.4k）、`garden_lamp`（2.05m 庭院灯 12.2k，含石座/车削铸铁柱/六角玻璃灯笼）。\n- 文件：聊天目录 `2027-01-02/new-chat-4/sculta-props/`（`src/*.sculta` 源、`glb/*.glb`、`props-kit.js`、`props-showcase.html` 夜景影棚、`props-usage.html` 白天地景接入示例、`README.md`）。\n- 已沉淀为本机 Skill **3D 道具工坊**（目录 `daoju-gongfang`）：新对话说「用道具工坊做个 XX / 石灯笼 / 路牌 / 木桶」即自动走 建模→导出→打包 kit→影棚出图→接入 全流程。\n- 渲染与截图：three r160 本地打包 + 本机 Edge 无头 SwiftShader（`playwright-core`），每张 25~50 s。",
    "updatedAt": "2027-01-02"
  }
];
