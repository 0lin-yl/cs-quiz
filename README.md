# 码题 · MySQL 刷题站

纯静态刷题站，零依赖、零构建，把文件夹丢到任意静态托管上就能用。

在线地址：<https://0lin-yl.github.io/mysql-quiz/>

## 有什么

- **刷题**：按板块 / 考点 / 题型筛选，单选、多选、判断、填空即时判分，简答和 SQL 大题走自评
- **测验**：按范围随机组卷、交卷判分、错题回顾
- **错题本**、**统计**
- **审核页**（`review-caun.html`）：逐题核对、标「通过 / 存疑」、写解析，写完一键导出 `questions.js` 覆盖题库
- 题库：中国农业大学《数据库系统原理及MySQL应用》课程考试试题，58 题，11 个板块 45 个考点，全部逐题核对过
- 记录只存在浏览器 localStorage，不联网、不上报

## 目录

```
index.html            首页
review-caun.html      审核页
assets/app.js         全部逻辑
assets/app.css        样式
assets/img/           题目配图
data/subjects.js      科目列表
data/mysql/
  topics.js           知识目录：11 板块 → 45 考点
  questions.js        题库：58 题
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
