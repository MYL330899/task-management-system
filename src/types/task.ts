// 任务状态枚举类型
export type TaskStatus = "pending" | "in_progress" | "completed";
// 任务优先级枚举类型
export type TaskPriority = "low" | "medium" | "high";

// 任务接口定义
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  created_at: Date;
  updated_at: Date;
  tags: string[];
}

// 任务表单数据接口
export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  tags: string; // 用逗号分隔的标签字符串
}