# 古诗词知识图谱前端

基于 Vue 3、Vite 和 ECharts 的古诗词知识图谱可视化前端，包含诗人库、诗词库、诗人知识图谱、诗词知识图谱和诗词问答五个功能模块。

## 环境要求

开始前请确认本机已安装：

- Node.js：建议使用 Node.js 20 LTS 或 Node.js 22 LTS
- npm：Node.js 官方安装包通常已自带 npm

在终端执行以下命令检查是否安装成功：

```bash
node -v
npm -v
```

如果提示找不到命令，请先安装 Node.js：https://nodejs.org/

## 安装依赖

在终端中进入项目目录，即 `package.json` 所在目录：

```bash
cd "D:\知识图谱课程项目\poetry-kg-frontend\frontend"
```

安装项目依赖：

```bash
npm install
```

如果安装速度较慢，可以临时使用淘宝 npm 镜像：

```bash
npm install --registry=https://registry.npmmirror.com
```

项目使用 `package-lock.json` 锁定依赖版本，正常情况下请提交该文件，但不要提交 `node_modules`。

## 启动开发服务器

```bash
npm run dev
```

启动成功后，终端会显示本地访问地址，通常为：

```text
http://localhost:5173/
```

在浏览器中打开该地址即可查看页面。开发模式下修改源码后，页面会自动更新。

如果 5173 端口被占用，Vite 可能自动改用其他端口，请以终端输出的地址为准。

## 构建与预览

生成生产环境构建文件：

```bash
npm run build
```

构建结果默认输出到 `dist/` 目录，该目录不需要提交到 Git。

本地预览生产构建：

```bash
npm run preview
```

预览地址通常为：

```text
http://localhost:4173/
```

## 主要技术依赖

| 依赖 | 用途 |
| --- | --- |
| Vue 3 | 前端组件和页面开发 |
| Vite | 项目构建与开发服务器 |
| ECharts | 知识图谱关系图可视化 |
| @vitejs/plugin-vue | Vite 的 Vue 单文件组件支持 |

## 当前数据说明

当前版本使用 `src/data/mockGraph.js` 中的演示数据，不依赖后端服务即可运行。

后续对接真实接口时，主要修改 `src/api/index.js` 中的数据访问函数，页面组件不需要整体重写。

## 常见问题

### 1. 执行 npm install 报错

先检查 Node.js 是否符合版本要求，再尝试删除 `node_modules` 后重新安装：

```bash
npm install
```

如果仍失败，请把终端中的完整报错发给项目负责人。

### 2. npm run dev 后打不开页面

确认终端仍在运行，并使用终端显示的地址。不要关闭运行开发服务器的终端窗口。

### 3. 页面能运行，但提示端口被占用

结束之前运行的 Vite 进程，或使用 Vite 自动分配的新端口访问。
