import React, { useState } from 'react';
import { Priority, Task } from '../types';
import { createTask, updateTask } from '../utils/taskUtils';

interface TaskFormProps {
  task?: Task;
  onSubmit: (task: Task) => void;
  onCancel?: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onCancel }) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState<Priority>(task?.priority || 'medium');
  const [deadline, setDeadline] = useState(
    task?.deadline ? task.deadline.toISOString().split('T')[0] : ''
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    const deadlineDate = deadline ? new Date(deadline) : undefined;
    
    if (task) {
      // Update existing task
      const updatedTask = updateTask(task, {
        title,
        description,
        priority,
        deadline: deadlineDate
      });
      onSubmit(updatedTask);
    } else {
      // Create new task
      const newTask = createTask(title, description, priority, deadlineDate);
      onSubmit(newTask);
    }

    // Reset form if creating new task
    if (!task) {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDeadline('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Task Title *</label>
        <input
          id="title"
          type="text"
          className="form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          className="form-input form-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            className="form-input"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="deadline">Deadline</label>
          <input
            id="deadline"
            type="date"
            className="form-input"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
      </div>

      <div className="task-actions">
        <button type="submit" className="btn btn-primary">
          {task ? 'Update Task' : 'Add Task'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};