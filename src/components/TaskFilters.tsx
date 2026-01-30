import React from 'react';
import { FilterType, SortType, TaskFilters } from '../types';

interface TaskFiltersProps {
  filters: TaskFilters;
  onFiltersChange: (filters: TaskFilters) => void;
  taskCounts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const TaskFiltersComponent: React.FC<TaskFiltersProps> = ({
  filters,
  onFiltersChange,
  taskCounts
}) => {
  const handleFilterChange = (filter: FilterType) => {
    onFiltersChange({ ...filters, filter });
  };

  const handleSortChange = (sort: SortType) => {
    const sortDirection = filters.sort === sort && filters.sortDirection === 'desc' ? 'asc' : 'desc';
    onFiltersChange({ ...filters, sort, sortDirection });
  };

  return (
    <div className="filters">
      <div className="filter-group">
        <div>
          <label>Filter:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filters.filter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All ({taskCounts.all})
            </button>
            <button
              className={`filter-btn ${filters.filter === 'active' ? 'active' : ''}`}
              onClick={() => handleFilterChange('active')}
            >
              Active ({taskCounts.active})
            </button>
            <button
              className={`filter-btn ${filters.filter === 'completed' ? 'active' : ''}`}
              onClick={() => handleFilterChange('completed')}
            >
              Completed ({taskCounts.completed})
            </button>
          </div>
        </div>

        <div>
          <label>Sort by:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filters.sort === 'date' ? 'active' : ''}`}
              onClick={() => handleSortChange('date')}
            >
              Date {filters.sort === 'date' && (filters.sortDirection === 'desc' ? '↓' : '↑')}
            </button>
            <button
              className={`filter-btn ${filters.sort === 'priority' ? 'active' : ''}`}
              onClick={() => handleSortChange('priority')}
            >
              Priority {filters.sort === 'priority' && (filters.sortDirection === 'desc' ? '↓' : '↑')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};