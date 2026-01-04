import { useState } from 'react';
import type { Task } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { TaskForm } from './TaskForm';
import { format } from 'date-fns';
import { FaTrash, FaEdit, FaTag } from 'react-icons/fa';

// 定义Props类型
interface TaskCardProps {
  task: Task;
}

// 具名导出（核心！必须用export const）
export const TaskCard = ({ task }: TaskCardProps) => {
  const { deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  // 获取优先级样式类
  const getPriorityClass = () => {
    switch (task.priority) {
      case 'low': return 'bg-priority-low';
      case 'medium': return 'bg-priority-medium';
      case 'high': return 'bg-priority-high';
    }
  };

  return (
    <>
      {isEditing ? (
        <TaskForm editTaskId={task.id} onClose={() => setIsEditing(false)} />
      ) : (
        <div className="task-card">
          {/* 优先级指示器 */}
          <div className={`w-1.5 h-full absolute top-0 left-0 rounded-l-lg ${getPriorityClass()}`}></div>
          
          <div className="ml-4">
            {/* 任务标题和操作按钮 */}
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg">{task.title}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-blue-600 hover:text-blue-800"
                  aria-label="编辑任务"
                >
                  <FaEdit size={16} />
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-600 hover:text-red-800"
                  aria-label="删除任务"
                >
                  <FaTrash size={16} />
                </button>
              </div>
            </div>

            {/* 任务描述 */}
            {task.description && (
              <p className="text-gray-600 text-sm mb-3">{task.description}</p>
            )}

            {/* 标签 */}
            {task.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {task.tags.map(tag => (
                  <span key={tag} className="flex items-center text-xs px-2 py-1 bg-gray-200 rounded-full">
                    <FaTag size={10} className="mr-1" /> {tag}
                  </span>
                ))}
              </div>
            )}

            {/* 元信息 */}
            <div className="flex justify-between text-xs text-gray-500">
              <div>创建于: {format(new Date(task.created_at), 'yyyy-MM-dd HH:mm')}</div>
              <div className={`px-2 py-0.5 rounded-full text-white ${
                task.status === 'pending' ? 'bg-status-pending' :
                task.status === 'in_progress' ? 'bg-status-in_progress' :
                'bg-status-completed'
              }`}>
                {task.status === 'pending' ? '待处理' :
                 task.status === 'in_progress' ? '进行中' : '已完成'}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};