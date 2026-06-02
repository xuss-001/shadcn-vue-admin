# shadcn-vue-admin Bug Scenarios

## Bug 1: System config API 数据一致性问题 ✅ IN PROGRESS
- **涉及文件**: example-system-config.api.ts, use-system-config.ts, appearance-form.vue, notifications-form.vue 等
- **问题描述**: 系统配置的 API 层 mutationKey 复制粘贴错误；composable 缺少错误处理、乐观更新无回滚、失败时 silent；其他设置表单未接入该系统
- **修改点**: ≥6 点分布在 ≥4 个文件
- **状态**: IN PROGRESS (Instance AA)

## Bug 2: 🔜 AVAILABLE
- 待发现

## Bug 3: 🔜 AVAILABLE
- 待发现
