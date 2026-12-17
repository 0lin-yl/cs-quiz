# 码题 · MySQL 刷题站

纯静态刷题站，零依赖、零构建，把文件夹丢到任意静态托管上就能用。

在线地址：<https://0lin-yl.github.io/mysql-quiz/>

## 有什么

- **刷题**：先勾选题型 / 状态 / 章节考点，再进答题界面；单选、多选、判断、填空即时判分，复合题一小问一页、按小问写、看答案后整体自评
- **笔记本**：刷题时每题都能「✎ 记笔记」，自动汇总到笔记本页、点开跳回原题；另有不挂题目的随手记，全部只存在本机浏览器
- **错题本**、**统计**
- 题库：3 套卷共 **153 题** —— 农大《数据库系统原理及MySQL应用》课程考试试题 54 题、NCRE 二级 MySQL 样题 33 题、NCRE 三级/四级数据库样题 66 题；11 个板块 46 个考点，答案均取自原卷
- 记录只存在浏览器 localStorage，不联网、不上报

## 目录

```
index.html            首页
assets/app.js         全部逻辑
assets/app.css        样式
assets/img/           题目配图
data/subjects.js      科目列表
data/mysql/
  topics.js           知识目录：11 板块 → 46 考点
  questions.js        题库：153 题
题库维护说明.md        字段说明、加题流程
```

## 本地打开

直接双击 `index.html` 即可，不需要起服务器。

## 重新部署（把这个文件夹交给 AI，说「部署我的文件」）

没有构建步骤，所以只有三步：

```bash
git init -b main
git add -A && git commit -m "deploy"
git remote add origin https://github.com/<你的账号>/mysql-quiz.git
git push -u origin main
```

然后在仓库 Settings → Pages 里把 Source 选成 `Deploy from a branch` / `main` / `/ (root)`，等 1 分钟左右访问 `https://<你的账号>.github.io/mysql-quiz/`。

也可以不改仓库，直接换任意静态托管：Vercel、Netlify、Cloudflare Pages 都是拖进去就完事，入口文件 `index.html`。

## 加题

见 `题库维护说明.md`。要点：题库是 `data/mysql/questions.js` 里一个 JS 数组，改完把 `index.html` 里 `?v=` 的版本号往后挪一位，避免浏览器读缓存。
