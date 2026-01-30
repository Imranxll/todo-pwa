export type Priority = 'low' | 'medium' | 'high';
export type FilterType = 'all' | 'active' | 'completed';
export type SortType = 'date' | 'priority';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  deadline?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskFilters {
  filter: FilterType;
  sort: SortType;
  sortDirection: 'asc' | 'desc';
}