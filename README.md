# Campus TaskFlow

Campus TaskFlow 是一个面向大学生的学习任务与课程管理平台，使用 React 构建，包含任务管理、课程表、学习笔记、资料库、消息提醒和数据仪表盘等核心功能。

## 技术栈

- React
- React Router
- Axios
- Webpack
- json-server
- localStorage
- CSS
- Git / GitHub / GitHub Pages

## 核心功能

- 用户注册、登录、退出与前端路由鉴权
- 学习任务的新增、删除、状态切换、筛选、搜索和排序
- 课程表的新增、删除和按星期展示
- 学习笔记的新增、删除、标签筛选和 Markdown 预览
- 学习资料的前端模拟上传、分类、搜索和删除
- 消息中心的未读/已读状态管理
- 仪表盘统计学习任务、课程和完成进度
- 响应式布局，适配桌面端和平板/移动端

## 项目亮点

- 使用模块化目录结构组织业务代码，包含 auth、task、course、note、file、message、dashboard 等模块。
- 封装 Axios 请求层，统一处理接口请求和错误信息。
- 封装 Button、Modal、Empty、Loading、SearchBox 等通用组件，提高复用性。
- 使用自定义 Hooks 封装 localStorage、防抖和异步请求逻辑。
- 使用 Git 分支开发和 Pull Request 流程模拟真实团队协作。

## 本地运行

```bash
npm install
npm run server
npm run dev