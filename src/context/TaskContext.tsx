import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Task, TaskStatus, TaskPriority } from '../types/task';

// 创建上下文类型
interface TaskContextType {
  tasks: Task[];
  addTask: (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => void;
  updateTask: (id: string, updatedData: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  filterTasks: (status?: TaskStatus, priority?: TaskPriority, tag?: string) => Task[];
  updateTaskStatus: (id: string, status: TaskStatus) => void;
}

// 创建上下文
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// 提供器组件
export const TaskProvider = ({ children }: { children: ReactNode }) => {
  // 从本地存储加载任务
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // 保存任务到本地存储
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 添加任务（原生API生成唯一ID，无第三方依赖）
  const addTask = (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    const newTask: Task = {
      id: crypto.randomUUID(), // 浏览器原生唯一ID生成器
      created_at: new Date(),
      updated_at: new Date(),
      ...taskData
    };
    setTasks([...tasks, newTask]);
  };

  // 更新任务
  const updateTask = (id: string, updatedData: Partial<Task>) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { ...task, ...updatedData, updated_at: new Date() } 
        : task
    ));
  };

  // 删除任务
  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // 更新任务状态（用于拖拽）
  const updateTaskStatus = (id: string, status: TaskStatus) => {
    updateTask(id, { status });
  };

  // 筛选任务
  const filterTasks = (status?: TaskStatus, priority?: TaskPriority, tag?: string) => {
    return tasks.filter(task => {
      const statusMatch = !status || task.status === status;
      const priorityMatch = !priority || task.priority === priority;
      const tagMatch = !tag || task.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()));
      return statusMatch && priorityMatch && tagMatch;
    });
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      updateTask,
      deleteTask,
      filterTasks,
      updateTaskStatus
    }}>
      {children}
    </TaskContext.Provider>
  );
};

// 自定义Hook用于使用上下文
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};