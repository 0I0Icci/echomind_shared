# echomind-shared

EchoMind 公共数据包 — 沟通风格、MBTI 认知功能、对话状态定义。

前端（UMD 浏览器全局变量 `EchoMindShared`）和后端（CommonJS `require`）通用。

## 模块

| 模块 | 内容 |
|------|------|
| `src/styles.js` | 4 种沟通风格的定义、标签、策略指令 |
| `src/mbti.js` | 8 个认知功能描述、16 型 MBTI 功能排序 |
| `src/states.js` | 对话状态常量、需求类型、迁移映射 |
| `src/info.js` | 信息维度定义（用于理解度追踪） |

## 使用

```js
// Node.js
const shared = require('@0I0Icci/echomind-shared');
console.log(shared.RESULT_DESCRIPTIONS['Emotion-first'].label); // 共情型
```

```html
<!-- 浏览器 -->
<script src="./echomind-shared.js"></script>
<script>
  console.log(EchoMindShared.RESULT_DESCRIPTIONS['Emotion-first'].label); // 共情型
</script>
```

## 构建

```bash
npm install
npm run build   # 输出 dist/index.cjs + dist/index.browser.js
```
