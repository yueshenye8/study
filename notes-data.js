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
    "tags": ["Three.js", "单文件HTML", "3D场景复刻", "雪景漫游"],
    "date": "2027-01-01",
    "content": "- 在线体验：https://4mk0gxw1hf010.doubao.link/app/app_17n0ftfh9k1\n- 形态：单个离线 HTML（Three.js 内联打包），适配荣耀平板 10 横屏 / 电脑 / 手机。\n- 场景：按卫星图与世界坐标还原融创·凡尔赛花园一期——孝泉湖、环路 37 排联排别墅（积雪双坡屋顶）、东门三拱门、会所与泳池、木栈道与观湖亭。\n- 交互：拖动转视角、WASD 第三人称走动、Shift 快走、右侧地名切换视角、自动巡游 / 俯瞰；小地图显示全局与朝向。\n- 玩法：孝泉湖上 E 键上下木船，W/S 划船、A/D 转向；会所泳池可下水，俯卧划水姿态 + 水波涟漪；小区红线内雪地随处可走并留脚印。\n- 碰撞：建筑/围墙/绿篱/树/喷泉/栏杆/湖面用旋转矩形与圆形碰撞体，避免穿墙。"
  }
];
