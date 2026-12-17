---
title: 你好，世界：博客开张了
date: 2026-12-17 12:00:00
categories:
  - 随笔
tags:
  - 开始
  - 生活
description: 第一篇博客文章，记录这个小小站点的开始。
---

欢迎来到我的个人博客。

这是第一篇文章。以后我会在这里写下自己的经历、生活里的小事，以及一些值得记下来的想法。

## 怎么发布新文章

在博客目录里运行：

```bash
npx hexo new post "文章标题"
```

然后在 `source/_posts/` 里找到新生成的 Markdown 文件，写完保存：

```bash
npm run clean
npm run build
npm run server
```

打开 `http://localhost:4000` 就能在本地预览。确认没问题后提交并推送到 GitHub，ESA Pages 会自动重新部署。

## 图片怎么放

把图片放到 `source/images/` 目录，然后在文章里这样引用：

```markdown
![图片说明](/images/example.jpg)
```

> 把 `source/about/index.md` 改成你的自我介绍，在 `_config.yml` 里把标题、作者、域名换成你自己的即可。
