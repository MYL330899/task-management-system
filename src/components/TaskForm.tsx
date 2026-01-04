import { useState, useEffect } from 'react';
import type { TaskFormData, TaskStatus, TaskPriority } from '../types/task';
import { useTasks } from '../context/TaskContext';

interface TaskFormProps {
  editTaskId?: string;
  onClose: () => void;
}

export const TaskForm = ({ editTaskId, onClose }: TaskFormProps) => {
  const { addTask, updateTask, tasks } = useTasks();
  
  // 初始化表单数据
  const initialFormData: TaskFormData = {
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    tags: ''
  };

  const [formData, setFormData] = useState<TaskFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // 编辑模式：加载现有任务数据
  useEffect(() => {
    if (editTaskId) {
      const taskToEdit = tasks.find(task => task.id === editTaskId);
      if (taskToEdit) {
        setFormData({
          title: taskToEdit.title,
          description: taskToEdit.description,
          status: taskToEdit.status,
          priority: taskToEdit.priority,
          tags: taskToEdit.tags.join(', ')
        });
      }
    }
  }, [editTaskId, tasks]);

  // 表单验证
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) {
      newErrors.title = '标题不能为空';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // 处理标签（分割成数组）
    const tags = formData.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag);

    if (editTaskId) {
      // 更新现有任务
      updateTask(editTaskId, {
        title: formData.title,
        description: formData.description,
        status: formData.status,
        priority: formData.priority,
        tags
      });
    } else {
      // 创建新任务
      addTask({
        title: formData.title,
        description: formData.description,
        status: formData.status,
        priority: formData.priority,
        tags
      });
    }

    // 重置表单并关闭
    setFormData(initialFormData);
    onClose();
  };

  // 处理表单输入变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">{editTaskId ? '编辑任务' : '创建新任务'}</h2>
      <form onSubmit={handleSubmit}>
        {/* 标题输入 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">标题 *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        {/* 描述输入 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* 状态选择 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">状态</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="pending">待处理</option>
            <option value="in_progress">进行中</option>
            <option value="completed">已完成</option>
          </select>
        </div>

        {/* 优先级选择 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">优先级</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </div>

        {/* 标签输入 */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">标签 (用逗号分隔)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="例如：工作, 紧急, 个人"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* 提交按钮 */}
        <div className="flex space-x-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {editTaskId ? '更新任务' : '创建任务'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
          >
            取消
          </button>
        </div>
      </form>
    </div>
  );
};