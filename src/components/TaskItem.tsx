import React from 'react';
import { Task } from '../types';
import { formatDate, isOverdue } from '../utils/taskUtils';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onEdit, onDelete }) => {
  const handleToggle = () => {
    onToggle(task.id);
  };

  const handleEdit = () => {
    onEdit(task);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const overdue = isOverdue(task);

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={handleToggle}
        />
        <div className="task-content">
          <h3 className={`task-title ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div className="task-meta">
            <span className={`priority-badge priority-${task.priority}`}>
              {task.priority}
            </span>
            {task.deadline && (
              <span className={`deadline ${overdue ? 'overdue' : ''}`}>
                📅 {formatDate(task.deadline)}
                {overdue && ' (Overdue)'}
              </span>
            )}
            <span>Created: {formatDate(task.createdAt)}</span>
          </div>
        </div>
      </div>
      <div className="task-actions">
        <button
          className="btn btn-small btn-secondary"
          onClick={handleEdit}
        >
          Edit
        </button>
        <button
          className="btn btn-small btn-danger"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};