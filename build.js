// esbuild 构建脚本
// 输出 CJS（Node） + UMD（浏览器）双格式
const esbuild = require("esbuild");
const pkg = require("./package.json");

async function main() {
  // CJS — 后端 require
  await esbuild.build({
    entryPoints: ["src/index.js"],
    outfile: "dist/index.cjs",
    bundle: true,
    platform: "node",
    format: "cjs",
    target: "node18",
  });

  // UMD — 浏览器 script 标签，全局变量 EchoMindShared
  await esbuild.build({
    entryPoints: ["src/index.js"],
    outfile: "dist/index.browser.js",
    bundle: true,
    platform: "browser",
    format: "iife",
    globalName: "EchoMindShared",
    target: "es2015",
  });

  console.log(`✓ echomind-shared v${pkg.version} built (CJS + UMD)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
