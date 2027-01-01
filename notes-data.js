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
  }
];
