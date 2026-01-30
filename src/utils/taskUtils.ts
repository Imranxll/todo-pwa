import { Task, Priority, FilterType, SortType } from '../types';

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const createTask = (
  title: string,
  description?: string,
  priority: Priority = 'medium',
  deadline?: Date
): Task => {
  const now = new Date();
  return {
    id: generateId(),
    title: title.trim(),
    description: description?.trim(),
    completed: false,
    priority,
    deadline,
    createdAt: now,
    updatedAt: now
  };
};

export const updateTask = (task: Task, updates: Partial<Task>): Task => {
  return {
    ...task,
    ...updates,
    updatedAt: new Date()
  };
};

export const filterTasks = (tasks: Task[], filter: FilterType): Task[] => {
  switch (filter) {
    case 'active':
      return tasks.filter(task => !task.completed);
    case 'completed':
      return tasks.filter(task => task.completed);
    default:
      return tasks;
  }
};

export const sortTasks = (
  tasks: Task[],
  sortBy: SortType,
  direction: 'asc' | 'desc' = 'desc'
): Task[] => {
  const sorted = [...tasks].sort((a, b) => {
    let comparison = 0;

    if (sortBy === 'date') {
      comparison = a.createdAt.getTime() - b.createdAt.getTime();
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
    }

    return direction === 'asc' ? comparison : -comparison;
  });

  return sorted;
};

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'high':
      return '#ef4444'; // red-500
    case 'medium':
      return '#f59e0b'; // amber-500
    case 'low':
      return '#10b981'; // emerald-500
  }
};

export const isOverdue = (task: Task): boolean => {
  if (!task.deadline || task.completed) return false;
  return new Date() > task.deadline;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};