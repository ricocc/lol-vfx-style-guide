# League of Legends VFX Style Guide Reader

《英雄联盟》视觉特效制作指南的非官方多语言阅读版。网站按英文原稿的页序排版，收录玩法表达、明度、色彩、形状和时间节奏等制作准则。

An unofficial multilingual reader for Riot Games’ League of Legends VFX Style Guide. It preserves the original page sequence and includes chapter navigation, zoomable figures, seven original demo clips, and light and dark themes.

## 阅读 / Read

[在线阅读](https://ricocc.github.io/lol-vfx-style-guide/) · 直接在浏览器打开 `index.html` 即可离线阅读。语言切换保留当前小节和主题。

Open `index.html` in a browser to read offline. Switching languages keeps your current section and theme.

| 语言 / Language | 入口 / Entry |
| --- | --- |
| 简体中文 | [index.html](index.html) |
| English · Original | [en.html](en.html) |
| 日本語 | [ja.html](ja.html) |
| 한국어 | [ko.html](ko.html) |
| Español | [es.html](es.html) |

## PDF

- [简体中文版](PDF/%E8%8B%B1%E9%9B%84%E8%81%94%E7%9B%9F%E8%A7%86%E8%A7%89%E7%89%B9%E6%95%88%E5%88%B6%E4%BD%9C%E6%8C%87%E5%8D%97_%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87%E7%89%88.pdf)
- [英文原版 / English original](PDF/VFX_Styleguide_final_public.pdf)

也可以在网站首页点「PDF 下载」，分别选择在线打开或保存到本地。

## 发布到 GitHub Pages

- **仓库名**　`lol-vfx-style-guide`
- **仓库地址**　[ricocc/lol-vfx-style-guide](https://github.com/ricocc/lol-vfx-style-guide)
- **仓库描述**　Unofficial multilingual reader for the League of Legends VFX Style Guide, with illustrations, demo clips, and light and dark themes.

1. 将本文件夹里的内容复制到仓库根目录，包括 `assets/`、`PDF/`、`licenses/` 和隐藏文件 `.nojekyll`。入口文件 `index.html` 应和 `README.md` 同级。
2. 在仓库的 **Settings → Pages** 中，选择 **Deploy from a branch**，指定 `main` 和 `/ (root)`，然后保存。发布后从 Pages 设置里的 **Visit site** 打开站点。[GitHub Pages 发布文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

五种语言页面的 GitHub 图标共用 [`site-config.js`](assets/js/site-config.js) 中配置的仓库地址。

根目录存放五种语言的 HTML 入口。样式位于 `assets/css/`，脚本位于 `assets/js/`，插图、视频和分享图位于 `assets/`，PDF 位于 `PDF/`。

## 署名 / Credits

原指南 *The Complete Guide to Creating Visual Effects Within League of Legends* 由 Riot Games《英雄联盟》视觉特效团队编制。本阅读版中的原稿文字、插图和演示来自该指南。

The original guide, illustrations, and demo clips are credited to Riot Games and the League of Legends VFX discipline.

图标来自 [Lucide](https://lucide.dev/)。许可文本见 [`licenses/`](licenses/)。
