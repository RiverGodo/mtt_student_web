# 医疗思维训练学生端

## 一、项目介绍

医疗思维训练学生端 Web 应用，用于支持学生在浏览器中进行医疗思维相关的练习与训练。  

- 技术栈：Vue CLI 3 + Webpack 4 + Vue 2 + Vue Router + Vuex + Mock.js  
- 接口请求：基于 `axios`  
- UI 组件库：`iview`  

## 二、功能模块概览

- **登录与首页**
  - 登录后进入学生端首页，首页提供四个主要入口：**场景练习、理论练习、作业、考试**。

- **场景练习**
  - 按症状难易度（不限 / 简单 / 适中 / 困难）和科室筛选病例。
  - 完整模拟临床流程：问诊、体格检查、辅助检查、诊断结果、治疗方案、模拟考试等环节。

- **理论练习**
  - 进入理论题库练习，包含练习前说明页和做题页面，用于巩固理论知识。

- **作业模块**
  - 查看教师布置的作业任务及状态。
  - 作业答题流程与场景练习类似，支持完整临床思维训练，提供作业结束页面。

- **考试模块**
  - 查看可参加的考试列表及状态。
  - 考试流程与作业类似，用于正式考核临床思维能力，提供考试结束页面。

- **个人中心与结果查看**
  - 个人中心：管理学生个人信息相关内容。
  - 报告查看：查看训练/考试生成的报告。
  - 成绩查询：按条件查询历史成绩和训练记录。

- **思维辅助与可视化**
  - 思维导图：以图形方式展示临床思维过程和结构，辅助理解与回顾。

- **其他**
  - 理论练习的前置信息页、做题页。
  - 错误页：401/404/500 等异常状态页面。

## 三、环境要求

- Node.js：建议 **v12+**（本项目基于 Vue CLI 3，过低版本可能无法正常运行）  
- 包管理工具：**npm** 或 **pnpm**（仓库中已存在 `pnpm-lock.yaml`，推荐使用 pnpm）  
- Git：用于克隆项目代码  

## 四、安装与启动

### 1. 克隆项目

```bash
git clone https://gitee.com/xuegekeji/mtt_student_web.git
cd mtt_student_web
```

### 2. 安装依赖

使用 npm：

```bash
npm install
```

或使用 pnpm（推荐）：

```bash
pnpm install
```

### 3. 启动本地开发环境

```bash
npm run dev
```

默认会以 `develop` 环境启动（对应 `.env.develop`），并自动打开浏览器。  

### 4. 构建打包

生产环境打包（对应 `.env.prod`）：

```bash
npm run build
```

其他环境打包（视项目配置选择）：

```bash
npm run build2   # 使用 prod2 配置
npm run test     # 使用 test 配置
npm run testxg   # 使用 testxg 配置
```

### 5. 本地静态服务启动

打包完成后，可通过自带的 Node 服务在本地启动静态服务：

```bash
npm run server   # 使用 public/prod.js
```

如需使用测试环境静态服务，可使用：

```bash
npm start        # 使用 public/test.js
```

## 五、目录结构说明

```bash
.
├── config               # 开发相关配置
├── public               # 打包输出和静态资源（含 Node 启动脚本）
└── src
    ├── api              # AJAX 请求封装
    ├── assets           # 项目静态资源
    │   ├── icons        # 自定义图标资源
    │   └── images       # 图片资源
    ├── components       # 公共组件
    ├── config           # 项目运行配置
    ├── directive        # 自定义指令
    ├── libs             # 工具函数封装
    ├── locale           # 多语言文件
    ├── mock             # mock 模拟数据
    ├── router           # 路由配置
    ├── store            # Vuex 配置
    ├── view             # 具体页面文件
    └── tests            # 测试相关
└── vue.config.js        # Vue CLI 配置文件
```

## 六、环境配置说明（.env.xxx）

项目通过多套 `.env.xxx` 文件管理不同环境的配置，例如：`.env.develop`、`.env.test`、`.env.testxg`、`.env.prod`、`.env.prod2` 等。  

常用变量示例：

```env
NODE_ENV=testing
```

- 当 `NODE_ENV` 为 `production` 或非 `production` 时，线上打包统一按 `production` 处理（依业务约定）。  

```env
VUE_APP_CURR_API=http://api.mttdev.9linetech.com/mtt_student_xg/
```

- **说明**：接口请求的前缀地址，所有 API 请求会在此基础上进行拼接。  

```env
VUE_APP_CURR_PUBLIC_PATH=http://sfile.9mededu.com/mtt_student_web/dist/
```

- **说明**：静态资源 CDN 地址（对应 `publicPath`），打包后的静态文件会通过该地址访问。  

```env
VUE_APP_TITLE=mtt_student_web
```

- **说明**：项目标题（可用于浏览器 Tab 标题等）。  

## 七、构建命令扩展（package.json）

如需新增一套环境（例如 `xxx`），可在 `package.json` 的 `scripts` 中增加一条命令：

```json
"xxx": "rm -rf public/dist && vue-cli-service build --mode xxx"
```

- 同时需要新增 `.env.xxx` 配置文件，保证 `--mode xxx` 对应的环境变量存在。  

## 八、PM2 启动配置（.env.config.js 示例）

如需通过 PM2 管理多环境 Node 服务，可新增 `.env.config.js`（文件名可按需调整），示例如下：

```js
{
  // 生产环境
  name: "xxx",
  // 项目启动入口文件
  script: "./public/prod.js",
  // 项目环境变量
  env: {
    PORT: 8013 // 端口
  }
}
```

使用 PM2 启动指定环境：

```bash
pm2 start .env.config.js --only xxx
```

## 九、部署脚本示例（xxx.deploy.sh）

可通过自定义部署脚本自动完成构建、上传静态资源以及重启 PM2 服务，例如新增 `xxx.deploy.sh`：

```bash
#!/bin/bash

echo "开始编译项目!"
npm run xxx

echo "开始上传静态资源到 OSS!"
distPath="./public/dist"
ossPath="oss://jhyl-static-file/xxx/dist"
ossutil64 cp $distPath $ossPath -r -u

echo "上传结束！"
echo "重新启动项目！"
pm2 restart xxx
```

- `npm run xxx`：对应前文在 `package.json` 中新增的构建命令。  
- `ossutil64`：用于将静态资源上传至 OSS，请确保服务器已正确安装并配置访问凭证。  

> 以上配置和命令请根据实际环境（域名、OSS 路径、端口等）进行适当调整。  

## 作者

wsq <924384288@qq.com>

## ☕ 请作者喝杯奶茶

如果这个项目对你有帮助，欢迎请作者喝杯奶茶(后端代码请联系作者) 🥤

<div align="center">
  <img src="https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png" alt="请作者喝杯奶茶" width="400">
</div>

---
