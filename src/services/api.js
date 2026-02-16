import axios from 'axios';
import config from '../config';

// Base API URL - uses environment variable or fallback to localhost
const API_BASE_URL = config.API_URL;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== TASKS API ====================

export const tasksApi = {
  // Get all tasks with optional filters
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.team) params.append('team', filters.team);
    if (filters.task_owner) params.append('task_owner', filters.task_owner);
    if (filters.status) params.append('status', filters.status);
    if (filters.year) params.append('year', filters.year);
    if (filters.quarter) params.append('quarter', filters.quarter);
    
    const response = await api.get(`/tasks/?${params.toString()}`);
    return response.data;
  },

  // Get single task
  getOne: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  // Create new task
  create: async (taskData) => {
    const response = await api.post('/tasks/', taskData);
    return response.data;
  },

  // Update task
  update: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  // Delete task
  delete: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  // Get default values (year, quarter, statuses)
  getDefaults: async () => {
    const response = await api.get('/tasks/utils/defaults');
    return response.data;
  },

  // Get next task ID
  getNextTaskId: async () => {
    const response = await api.get('/tasks/utils/next-task-id');
    return response.data;
  },
};

// ==================== TEAMS API ====================

export const teamsApi = {
  // Get all teams
  getAll: async () => {
    const response = await api.get('/teams/');
    return response.data;
  },

  // Create new team
  create: async (name) => {
    const response = await api.post('/teams/', { name });
    return response.data;
  },

  // Delete team
  delete: async (id) => {
    const response = await api.delete(`/teams/${id}`);
    return response.data;
  },
};

// ==================== OWNERS API ====================

export const ownersApi = {
  // Get all owners
  getAll: async () => {
    const response = await api.get('/owners/');
    return response.data;
  },

  // Create new owner
  create: async (name) => {
    const response = await api.post('/owners/', { name });
    return response.data;
  },

  // Delete owner
  delete: async (id) => {
    const response = await api.delete(`/owners/${id}`);
    return response.data;
  },
};

// ==================== DASHBOARD API ====================

export const dashboardApi = {
  // Get full dashboard data
  getData: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.team) params.append('team', filters.team);
    if (filters.task_owner) params.append('task_owner', filters.task_owner);
    if (filters.status) params.append('status', filters.status);
    if (filters.year) params.append('year', filters.year);
    if (filters.quarter) params.append('quarter', filters.quarter);
    
    const response = await api.get(`/dashboard/?${params.toString()}`);
    return response.data;
  },

  // Get stats only
  getStats: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.year) params.append('year', filters.year);
    if (filters.quarter) params.append('quarter', filters.quarter);
    
    const response = await api.get(`/dashboard/stats?${params.toString()}`);
    return response.data;
  },

  // Get overdue tasks
  getOverdueTasks: async () => {
    const response = await api.get('/dashboard/overdue-tasks');
    return response.data;
  },

  // Get summary by team
  getSummaryByTeam: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.year) params.append('year', filters.year);
    if (filters.quarter) params.append('quarter', filters.quarter);
    
    const response = await api.get(`/dashboard/summary-by-team?${params.toString()}`);
    return response.data;
  },

  // Get summary by owner
  getSummaryByOwner: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.year) params.append('year', filters.year);
    if (filters.quarter) params.append('quarter', filters.quarter);
    
    const response = await api.get(`/dashboard/summary-by-owner?${params.toString()}`);
    return response.data;
  },
};

export default api;