# shadcn-vue-admin Bug Scenarios

## Bug 1: System config API 数据一致性问题 ✅ DONE (5轮, 完成不满意)
- 涉及文件: 7个, 轮次: 5轮
- 核心: mutationKey 错误、API 无 onError、tasks 无 API 连接、类型丢失、mock 层缺失

## Bug 2: 设置系统持久化碎片化 ✅ IN PROGRESS
- 涉及文件: plugins/pinia/setup.ts, stores/theme.ts, stores/sidebar-config.ts, stores/auth.ts, composables/use-system-config.ts, composables/use-auth.ts, 多个设置表单组件
- 核心: sessionStorage vs localStorage 分裂导致主题/侧栏设置丢失、logout 不清持久化数据、多套存储系统(key)互相覆盖风险
- 预计修改点: ≥8点分布在 ≥6个文件
- 状态: IN PROGRESS (Instance AA)

## Bug 3: 🔜 AVAILABLE
- 待发现
