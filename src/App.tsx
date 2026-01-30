import { useState, useEffect } from 'react';
import { Task, TaskFilters } from './types';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskFiltersComponent } from './components/TaskFilters';
import { InstallPrompt } from './components/InstallPrompt';
import { OfflineIndicator } from './components/OfflineIndicator';
import { storageService } from './services/storage';
import { filterTasks, sortTasks, updateTask } from './utils/taskUtils';
import './styles/index.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState<TaskFilters>({
    filter: 'all',
    sort: 'date',
    sortDirection: 'desc'
  });

  // Initialize storage and load tasks
  useEffect(() => {
    const initApp = async () => {
      try {
        await storageService.init();
        const savedTasks = await storageService.getAllTasks();
        setTasks(savedTasks);
      } catch (error) {
        console.error('Failed to initialize app:', error);
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  // Handle task creation/update
  const handleTaskSubmit = async (task: Task) => {
    try {
      await storageService.saveTask(task);
      
      if (editingTask) {
        // Update existing task
        setTasks(prev => prev.map(t => t.id === task.id ? task : t));
        setEditingTask(null);
      } else {
        // Add new task
        setTasks(prev => [task, ...prev]);
      }
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  // Handle task toggle (complete/incomplete)
  const handleTaskToggle = async (id: string) => {
    try {
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      const updatedTask = updateTask(task, { completed: !task.completed });
      await storageService.saveTask(updatedTask);
      setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  // Handle task deletion
  const handleTaskDelete = async (id: string) => {
    try {
      await storageService.deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  // Handle task editing
  const handleTaskEdit = (task: Task) => {
    setEditingTask(task);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Filter and sort tasks
  const filteredTasks = filterTasks(tasks, filters.filter);
  const sortedTasks = sortTasks(filteredTasks, filters.sort, filters.sortDirection);

  // Calculate task counts
  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="app">
      <OfflineIndicator />
      
      <header className="header">
        <div className="container">
          <h1>Todo PWA</h1>
          <p>Your offline-first task manager</p>
        </div>
      </header>

      <main className="container">
        <TaskForm
          task={editingTask || undefined}
          onSubmit={handleTaskSubmit}
          onCancel={editingTask ? handleCancelEdit : undefined}
        />

        <TaskFiltersComponent
          filters={filters}
          onFiltersChange={setFilters}
          taskCounts={taskCounts}
        />

        <TaskList
          tasks={sortedTasks}
          onToggle={handleTaskToggle}
          onEdit={handleTaskEdit}
          onDelete={handleTaskDelete}
        />
      </main>

      <InstallPrompt />
    </div>
  );
}

export default App;