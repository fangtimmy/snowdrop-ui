export const catalog = [
  { id: 'projects', title: '项目管理', note: '看板与列表共享任务，分派负责人，追踪评审和截止日期。' },
  { id: 'dashboard', title: '数据仪表盘', note: '查看交付趋势，从统计卡片进入对应的任务明细。' },
  { id: 'settings', title: '设置中心', note: '编辑工作区，管理邀请、成员权限和通知偏好。' },
  { id: 'inbox', title: '收件箱', note: '按文件夹浏览会话，标星、归档、起草和回复邮件。' },
  { id: 'files', title: '文件管理', note: '在网格和列表中整理文档，导入、预览和移动文件。' },
  { id: 'chat', title: 'AI 会话', note: '切换历史记录，附加资料，体验可中断的模拟流式回复。' },
  { id: 'crm', title: '客户管理', note: '跟进客户，更新销售阶段，记录商机和下次联系时间。' },
  { id: 'console', title: '开发者控制台', note: '选择环境，查看部署日志，模拟发布与回滚。' },
  { id: 'finance', title: '财务管理', note: '登记收支、管理预算，按分类筛选和导出流水。' },
  { id: 'knowledge', title: '知识库', note: '按主题查找规范，编辑文档，讨论变更和恢复历史版本。' },
] as const;

export type AppId = typeof catalog[number]['id'];
