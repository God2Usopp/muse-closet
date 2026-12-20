# Muse · 星光衣橱

一款可以自由扩展的 2D 写真换装游戏。用浏览器搭配服装、妆发与配饰，完成主题挑战，导出 PNG，或分享一套造型。

[在线试玩](https://muse-lynn.vercel.app/) · [备用入口](https://god2usopp.github.io/muse-closet/) · [添加衣服和玩法](CONTRIBUTING.md) · [MIT 许可](LICENSE)

![Muse 游戏预览](cover.jpg)

## 在本地运行

仓库根目录就是静态网站。无需注册、数据库或安装前端框架。在项目根目录启动任意静态 HTTP 服务，例如有 Python 3 时可以运行下面的命令。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

访问 [本地游戏](http://127.0.0.1:8080/)。直接双击源码里的 index.html 可能遇到浏览器对本地图片的访问限制。相册与挑战记录使用当前浏览器的本地存储，换设备或切换域名不会自动同步。造型链接仅包含选项编号，不包含相册和手绘丝袜破口。

## 参与设计

想设计一个新主题，可以从 [src/pack.js](src/pack.js) 开始。将这一行放到 `challenges` 数组末尾并刷新页面，在“主题挑战”中试一试。

```js
["海边午后", "搭配蓝瓷泳装、透明跟和冰蓝美甲。", { dress: 17, shoe: 0, nail: 3, toe: 3 }],
```

服装素材放在 [assets](assets/) 目录，用 `outfits` 注册。要写独立玩法，可以监听 `muse:look` 事件。[贡献指南](CONTRIBUTING.md) 包含一件衣服的完整配置、丝袜遮罩坐标和成就系统示例。欢迎 Fork，或提交 Pull Request 一起完善游戏。

## 项目结构

| 文件 | 用途 |
| --- | --- |
| index.html、style.css | 页面、按钮、响应式布局和脚本顺序 |
| src/pack.js | 新服装和挑战的配置入口 |
| src/game.js | 界面状态、放大、挑战、撤销、相册和导出 |
| src/assets.js、src/fast.js | 素材表、按当前搭配请求高清图 |
| src/canvas.js、src/detail.js | 绘图工具和高清特写 |
| src/outfits.js、src/portrait.js | 衣服、头发、妆容、美瞳与图层合成 |
| src/hosiery.js、src/jewelry.js、src/nails.js | 丝袜、饰品和手脚美甲 |
| src/community.js、src/player.js | 分享链接和可选音乐 |

## 发布自己的版本

用静态托管平台发布项目根目录即可。分享链接根据浏览器当前网址生成。若替换默认服装，请同步更新 assets/entry.webp。内置缩略图以 t-分类编号.webp 命名，自定义服装可提供独立缩略图。

用 Node.js 运行 `node package.mjs` 可将可编辑文件打包为 Muse-source.zip。Windows 和 macOS 使用系统自带的 tar，Linux 需要 zip。工具只打包明确列出的文件与素材目录。发布前检查素材授权和压缩包内容。

## 许可

代码与文档按 [MIT 许可](LICENSE) 公开。内置游戏图像为生成式写真素材，配乐为程序合成的原创曲目。就项目作者有权授权的部分，随附游戏素材可依相同条款使用、修改和再分发。请保留许可声明。外部参考图、第三方商标和他人的肖像权益不在许可范围内。
