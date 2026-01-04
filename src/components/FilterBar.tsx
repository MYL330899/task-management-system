import { useState } from 'react';
// 关键修复：使用 import type 导入类型
import type { TaskStatus, TaskPriority } from '../types/task';
import { useTasks } from '../context/TaskContext';

export const FilterBar = () => {
  const [statusFilter, setStatusFilter] = useState<TaskStatus | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | ''>('');
  const [tagFilter, setTagFilter] = useState('');
  const { filterTasks } = useTasks();

  // 重置筛选条件
  const resetFilters = () => {
    setStatusFilter('');
    setPriorityFilter('');
    setTagFilter('');
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* 状态筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">状态</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TaskStatus | '')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">全部</option>
            <option value="pending">待处理</option>
            <option value="in_progress">进行中</option>
            <option value="completed">已完成</option>
          </select>
        </div>

        {/* 优先级筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">优先级</label>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as TaskPriority | '')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">全部</option>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </div>

        {/* 标签筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">标签</label>
          <input
            type="text"
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            placeholder="搜索标签..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* 重置按钮 */}
        <div className="flex items-end">
          <button
            onClick={resetFilters}
            className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
          >
            重置筛选
          </button>
        </div>
      </div>
    </div>
  );
};