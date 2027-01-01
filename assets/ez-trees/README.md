# EZ-Tree 树资产包（8 棵）

> 图例页（可在线看、可一键复制提示词）：https://yueshenye8.github.io/study/assets/ez-trees/gallery.html

来源：开源项目 [EZ-Tree](https://github.com/dgreenheck/ez-tree)（MIT，作者 Daniel Greenheck），`tree.generate()` 后用 `GLTFExporter` 导出为 glTF 2.0（`.glb`，贴图内嵌）。技术笔记见知识库条目 `ez-tree-threejs-trees`。

## 规格（所有文件一致）

- 只有两个子节点：`trunk`（树干）、`leaves`（树叶）
- **已归一化**：树高 = 1 单位，基部在 y = 0，x/z 居中 → `scale.setScalar(7)` 就是 7 米高
- 材质：标准 PBR；树干树皮贴图（粗糙度 0.95）；树叶 `alphaMode: MASK` + `doubleSided`（alphaTest 裁切，**不要**改成 `transparent: true`）
- 风动不随文件携带，要在运行时用 `onBeforeCompile` 加（见下）

## 清单

| 文件 | 中文名 | 树种 / 预设 | 三角面 | 大小 | 宽高比（宽/高）|
|---|---|---|---|---|---|
| `oak-medium.glb` | 橡树 A | Oak Medium #5203 | 11,554 | 1.01 MB | 0.86 |
| `oak-medium-b.glb` | 橡树 B | Oak Medium #77120 | 11,554 | 1.01 MB | 0.86 |
| `ash-medium.glb` | 白蜡 A | Ash Medium #4107 | 13,924 | 1.05 MB | 0.86 |
| `ash-medium-b.glb` | 白蜡 B | Ash Medium #88231 | 13,924 | 1.05 MB | 0.86 |
| `pine-large.glb` | 松树 A | Pine Large #6109 | 11,908 | 0.93 MB | 0.61 |
| `pine-large-b.glb` | 松树 B | Pine Large #30455 | 11,908 | 0.93 MB | 0.60 |
| `bush-2.glb` | 灌木 | Bush 2 #7001 | 3,032 | 0.50 MB | 1.02 |
| `bush-3.glb` | 大灌木 | Bush 3 #7002 | 12,420 | 0.90 MB | 1.56 |

## 使用提示词（整段复制给 AI）

```text
我有一组 EZ-Tree 导出的树模型（glTF，贴图内嵌），请把它们接进我的项目里。

【资产地址】https://yueshenye8.github.io/study/assets/ez-trees/
- oak-medium.glb / oak-medium-b.glb   橡树（11,554 面，约 1.0 MB）
- ash-medium.glb / ash-medium-b.glb   白蜡（13,924 面，约 1.05 MB）
- pine-large.glb / pine-large-b.glb   松树（11,908 面，约 0.93 MB）
- bush-2.glb 灌木（3,032 面，0.5 MB）/ bush-3.glb 大灌木（12,420 面，0.9 MB）

【规格】每个文件只有两个子节点：trunk（树干）、leaves（树叶）。已归一化：树高 = 1 单位、基部在 y=0、x/z 居中 → scale 直接就是"树有几米高"（例：7 米高的橡树写 scale.setScalar(7)）。PBR 材质，树叶 doubleSided + alphaTest 裁切。

【接入要求】
1. 用 three.js 的 GLTFLoader 加载（r160 及以上都行）；如果是单文件离线 HTML，就把 glb 转成 base64 内嵌，用 loader.parse(arrayBuffer)，不要用 fetch 读本地文件。
2. 数量多（>20 棵）用 InstancedMesh，一个树种 2 个 draw call（trunk 一个、leaves 一个）；少量用 gltf.scene.clone(true)。
3. 摆放：随机 rotation.y、scale 在 0.9~1.1 之间浮动、用 instanceColor 做 0.8~1.1 的明暗色差；树与树的间距不小于冠幅（宽高比 × 树高）× 0.8。
4. 风：clone 材质后 onBeforeCompile 改写 `#include <begin_vertex>`，按 position.y 的高度平方加权、叠加两个不同频率的 sin 摆动 transformed.x/z（树高=1 时叶子强度 0.035、树干 0.012），每帧更新 uTime；改颜色用 instanceColor，不要改共享材质。
5. 打开 castShadow / receiveShadow；树叶材质保持 alphaTest 裁切，不要改成 transparent: true。
6. 给我完整可运行的代码（单文件 HTML 优先），并留出可调的 windStrength 参数。

【这次要用树的场景】<改成你的需求，例如：给一个森林主题的儿童英语闯关页加一片小树林，平板横屏 1280×800，约 30 棵树围成环形，能拖动旋转视角>
```

## 风动参考实现（three.js）

```js
function addWind(sourceMat, strength) {
  const mat = sourceMat.clone();
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 };
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float h = clamp((position.y - 0.12) / 0.88, 0.0, 1.0);
      float w = h * h;
      float ph = position.x * 3.1 + position.z * 2.3;
      transformed.x += (sin(uTime * 1.0 + ph) * 0.65 + sin(uTime * 2.2 + ph * 2.3) * 0.25) * w * ${strength.toFixed(3)};
      transformed.z += (sin(uTime * 0.85 + ph * 1.7) * 0.38) * w * ${strength.toFixed(3)};
    `);
    mat.userData.shader = shader;
  };
  mat.customProgramCacheKey = () => 'wind-' + strength;
  return mat;
}
// 叶子 addWind(leaves.material, 0.035)、树干 addWind(trunk.material, 0.012)
// 每帧：shader.uniforms.uTime.value = t
```
