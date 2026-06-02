# shadcn-vue-admin Bug Scenarios

## Bug 1: System config API 数据一致性问题 ✅ DONE (5轮, 完成不满意)
## Bug 2: 设置系统持久化碎片化 ✅ DONE (4轮, 完成满意)
## Bug 3: Zod 校验架构碎片化 ✅ IN PROGRESS
- 涉及文件: validators(5个), pages/users/components/user-form.vue, pages/tasks/validators/task.validator.ts, pages/tasks/data/data.ts, pages/users/data/schema.ts
- 核心: 枚举定义在组件和 schema 中重复定义；z.email().min(1) 冗余误导；任务校验 status/label/priority 用 string 而非 enum；表单提交 any 类型泄漏
- 预计修改点: ≥7点分布在 ≥6个文件
- 状态: IN PROGRESS (Instance AA)
