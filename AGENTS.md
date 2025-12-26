# Repository Guidelines

## 项目结构与模块组织

- `src/` 为核心代码目录：`views/` 页面、`components/` 复用组件、`router/` 路由、`stores/` 状态、`lib/` 工具函数、`App.vue` 与 `main.ts` 为入口。
- `public/` 放置静态资源；`docs/` 保存项目文档；`env.d.ts` 与 `auto-imports.d.ts` 描述类型与自动导入。
- 构建与运行配置集中在 `vite.config.ts`、`tsconfig*.json`、`eslint.config.ts`。

## 构建、测试与开发命令

- `pnpm dev`：启动 Vite 开发服务。
- `pnpm build`：先类型检查再构建产物（`type-check` + `build-only`）。
- `pnpm preview`：本地预览生产构建。
- `pnpm type-check`：运行 `vue-tsc` 类型检查。
- `pnpm lint`：ESLint 修复与缓存。
- `pnpm format`：Prettier 格式化 `src/`（受 `.prettierignore` 影响）。

## 编码风格与命名约定

- 使用 Prettier（`semi: false`、`singleQuote: true`、`printWidth: 100`）与 ESLint（Vue/TS 配置）。
- 组件文件采用 PascalCase，如 `src/components/ui/Button.vue`；组合式函数用 `useXxx`。
- 优先遵循现有目录与文件命名，避免混用大小写与缩写。

## 测试指南

- 当前仓库未见测试框架或测试目录。
- 若新增测试，建议在 `src/**/__tests__/` 或 `src/**/*.spec.ts` 统一存放，并补充到脚本中。

## 提交与合并请求规范

- 近期提交多为简短中文描述（未使用 Conventional Commits），建议保持简洁明确的动宾短语。
- 合并请求需包含变更说明、关联问题链接；若涉及 UI，提供截图或录屏。

## 其他注意事项

- Node 版本要求：`^20.19.0 || >=22.12.0`（见 `package.json`）。
