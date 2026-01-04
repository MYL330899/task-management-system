import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import type { Task, TaskStatus } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { TaskCard } from './TaskCard';
import type { Ref, ClassAttributes, HTMLAttributes, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react';
import type { JSX } from 'react/jsx-runtime';

// 看板列定义
const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'pending', title: '待处理', color: 'bg-status-pending' },
  { id: 'in_progress', title: '进行中', color: 'bg-status-in_progress' },
  { id: 'completed', title: '已完成', color: 'bg-status-completed' },
];

export const KanbanBoard = () => {
  const { tasks, updateTaskStatus } = useTasks();

  // 按状态分组任务
  const groupedTasks = columns.reduce((acc, column) => {
    acc[column.id] = tasks.filter(task => task.status === column.id);
    return acc;
  }, {} as Record<TaskStatus, Task[]>);

  // 处理拖拽结束
  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // 拖拽到无效区域或同一列，不处理
    if (!destination || 
        (destination.droppableId === source.droppableId && 
         destination.index === source.index)) {
      return;
    }

    // 更新任务状态
    updateTaskStatus(draggableId, destination.droppableId as TaskStatus);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        {columns.map(column => (
          <div key={column.id} className="flex flex-col">
            <div className={`${column.color} text-white px-4 py-2 rounded-t-lg font-medium`}>
              {column.title} ({groupedTasks[column.id].length})
            </div>
            <Droppable droppableId={column.id}>
              {(provided: { innerRef: Ref<HTMLDivElement> | undefined; droppableProps: JSX.IntrinsicAttributes & ClassAttributes<HTMLDivElement> & HTMLAttributes<HTMLDivElement>; placeholder: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-gray-50 p-2 rounded-b-lg min-h-[300px]"
                >
                  {groupedTasks[column.id].map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                      {(provided: { innerRef: Ref<HTMLDivElement> | undefined; draggableProps: JSX.IntrinsicAttributes & ClassAttributes<HTMLDivElement> & HTMLAttributes<HTMLDivElement>; dragHandleProps: JSX.IntrinsicAttributes & ClassAttributes<HTMLDivElement> & HTMLAttributes<HTMLDivElement>; }) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          {/* 正确使用TaskCard组件 */}
                          <TaskCard task={task} />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
};