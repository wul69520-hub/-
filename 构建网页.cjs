// 运行 npm run build 即可同时更新网页版和单文件离线版。
const fs = require("node:fs")
const path = require("node:path")
const esbuild = require("esbuild")
process.chdir(__dirname)
esbuild.buildSync({
  entryPoints: ["站点.tsx"], outfile: "网页.js",
  bundle: true, platform: "browser", format: "iife",
  charset: "utf8", treeShaking: true, minify: true,
  legalComments: "inline", define: {"process.env.NODE_ENV": '"production"'}
})
const read = name => fs.readFileSync(name, "utf8")
const mime = {mp4:"video/mp4", webp:"image/webp", jpg:"image/jpeg", woff2:"font/woff2", png:"image/png"}
const license = read("开源许可.txt").replaceAll("*/", "* /")
let html = read("index.html").replace(/<link rel="preload"[^>]*>/g, "")
let js = read("网页.js")
for (const file of fs.readdirSync("素材")) {
  if (file.startsWith(".")) continue
  const key = "素材/" + file
  if (!js.includes(key) && !html.includes(key)) continue
  const type = mime[path.extname(file).slice(1).toLowerCase()]
  if (!type) throw new Error("请在构建脚本中添加文件类型 " + key)
  const data = "data:" + type + ";base64," + fs.readFileSync(key).toString("base64")
  js = js.replaceAll(key, () => data)
  html = html.replaceAll(key, () => data)
}
html = html.replace('<script defer src="网页.js"></script>', () =>
    '<script>\n/*!\n' + license + '*/\n' + js.replace(/<\/script/gi, '<\\/script') + '\n</script>')
if (html.includes("素材/") || html.includes('src="网页.js"')) throw new Error("离线网页仍依赖外部文件，请检查素材路径")
fs.mkdirSync("离线预览", {recursive:true})
fs.writeFileSync("离线预览/熊秉汉·互动作品集·离线版.html", html)
console.log("已更新 网页.js 和 离线预览/熊秉汉·互动作品集·离线版.html")
