# 逃离计划 · 作品集站点

基于 React + Vite。项目列表可来自本地 `config.js`，也可通过 Notion 数据库同步。

## 本地开发

```bash
cd "/Users/lisiteng/Desktop/逃离计划"
npm install
npm run dev
```

浏览器打开终端里显示的地址（一般为 `http://localhost:5173/`）。

## 从 Notion 同步项目（第一次照做即可）

我无法替你在 Notion 里登录或创建密钥，你需要在本机完成「复制粘贴」这几步：

1. **创建集成并复制密钥**  
   打开 [Notion My integrations](https://www.notion.so/my-integrations) → **New integration** → 复制 **Internal Integration Secret**（形如 `secret_xxx`）。

2. **把集成连到你的数据库**  
   在 Notion 里打开存项目的那张**数据库** → 右上角 **…** → **Connections**（或「连接到」）→ 勾选上一步创建的集成。

3. **在项目里配置环境变量**  
   在项目根目录复制模板并编辑（文件名必须是 `.env`）：

   ```bash
   cp .env.example .env
   ```

   用文本编辑器打开 `.env`，填两行（不要加引号）：

   - `NOTION_TOKEN=` 后面粘贴 **Secret**
   - `NOTION_DATABASE_ID=` 后面粘贴数据库 ID（在数据库页面的地址栏里，32 位字母数字，带连字符也可以）

4. **执行同步**

   ```bash
   npm run sync:notion
   ```

   成功时会提示写入 `src/data/notion.generated.json`。首次会下载图片到 `public/notion-media/`，可能较慢，等终端结束即可。

5. **再开开发服务器**：`npm run dev`。

### 常见问题

- **「缺少 NOTION_TOKEN」**：说明 `.env` 没建好或变量名写错，或不在项目根目录执行命令。
- **同步报错 401/403**：检查集成是否已连接到该数据库；Token 是否完整复制。
- **终端里「跳过无 Slug 的行」**：数据库里有些行没有填 **Slug / 路径** 列，不同步到网站，属正常。

---

以下为创建项目时的 Vite 模板说明（可忽略）。

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware ESLint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to add TypeScript and [`typescript-eslint`](https://typescript-eslint.io) to this project.
