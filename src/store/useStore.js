import { create } from 'zustand';
import { tasksApi, teamsApi, ownersApi, dashboardApi } from '../services/api';

const useStore = create((set, get) => ({
  // ==================== STATE ====================
  
  // Tasks
  tasks: [],
  tasksLoading: false,
  tasksError: null,

  // Teams
  teams: [],
  teamsLoading: false,

  // Owners
  owners: [],
  ownersLoading: false,

  // Dashboard
  dashboard: null,
  dashboardLoading: false,

  // Defaults
  defaults: null,

  // Filters
  filters: {
    team: '',
    task_owner: '',
    status: '',
    year: '',
    quarter: '',
  },

  // Modals
  isTaskModalOpen: false,
  isTeamModalOpen: false,
  isOwnerModalOpen: false,
  isDeleteModalOpen: false,
  isCommentModalOpen: false,

  // Selected task for edit/delete
  selectedTask: null,
  pendingStatusChange: null,

  // ==================== ACTIONS ====================

  // Set filters
  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
  },

  // Clear filters
  clearFilters: () => {
    set({
      filters: {
        team: '',
        task_owner: '',
        status: '',
        year: '',
        quarter: '',
      },
    });
  },

  // ==================== TASKS ACTIONS ====================

  // Fetch all tasks
  fetchTasks: async () => {
    set({ tasksLoading: true, tasksError: null });
    try {
      const filters = get().filters;
      const cleanFilters = {};
      
      Object.keys(filters).forEach((key) => {
        if (filters[key]) {
          cleanFilters[key] = filters[key];
        }
      });

      const data = await tasksApi.getAll(cleanFilters);
      set({ tasks: data, tasksLoading: false });
    } catch (error) {
      set({ tasksError: error.message, tasksLoading: false });
      console.error('Error fetching tasks:', error);
    }
  },

  // Create task
  createTask: async (taskData) => {
    try {
      const newTask = await tasksApi.create(taskData);
      set((state) => ({
        tasks: [newTask, ...state.tasks],
      }));
      // Refresh dashboard
      get().fetchDashboard();
      return { success: true, data: newTask };
    } catch (error) {
      console.error('Error creating task:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to create task' 
      };
    }
  },

  // Update task
  updateTask: async (id, taskData) => {
    try {
      const updatedTask = await tasksApi.update(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? updatedTask : task
        ),
      }));
      // Refresh dashboard
      get().fetchDashboard();
      return { success: true, data: updatedTask };
    } catch (error) {
      console.error('Error updating task:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to update task' 
      };
    }
  },

  // Delete task
  deleteTask: async (id) => {
    try {
      await tasksApi.delete(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      }));
      // Refresh dashboard
      get().fetchDashboard();
      return { success: true };
    } catch (error) {
      console.error('Error deleting task:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to delete task' 
      };
    }
  },

  // ==================== TEAMS ACTIONS ====================

  // Fetch all teams
  fetchTeams: async () => {
    set({ teamsLoading: true });
    try {
      const data = await teamsApi.getAll();
      set({ teams: data, teamsLoading: false });
    } catch (error) {
      set({ teamsLoading: false });
      console.error('Error fetching teams:', error);
    }
  },

  // Create team
  createTeam: async (name) => {
    try {
      const newTeam = await teamsApi.create(name);
      set((state) => ({
        teams: [...state.teams, newTeam].sort((a, b) => 
          a.name.localeCompare(b.name)
        ),
      }));
      return { success: true, data: newTeam };
    } catch (error) {
      console.error('Error creating team:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to create team' 
      };
    }
  },

  // ==================== OWNERS ACTIONS ====================

  // Fetch all owners
  fetchOwners: async () => {
    set({ ownersLoading: true });
    try {
      const data = await ownersApi.getAll();
      set({ owners: data, ownersLoading: false });
    } catch (error) {
      set({ ownersLoading: false });
      console.error('Error fetching owners:', error);
    }
  },

  // Create owner
  createOwner: async (name) => {
    try {
      const newOwner = await ownersApi.create(name);
      set((state) => ({
        owners: [...state.owners, newOwner].sort((a, b) => 
          a.name.localeCompare(b.name)
        ),
      }));
      return { success: true, data: newOwner };
    } catch (error) {
      console.error('Error creating owner:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to create owner' 
      };
    }
  },

  // ==================== DASHBOARD ACTIONS ====================

  // Fetch dashboard data
  fetchDashboard: async () => {
    set({ dashboardLoading: true });
    try {
      const filters = get().filters;
      const cleanFilters = {};
      
      Object.keys(filters).forEach((key) => {
        if (filters[key]) {
          cleanFilters[key] = filters[key];
        }
      });

      const data = await dashboardApi.getData(cleanFilters);
      set({ dashboard: data, dashboardLoading: false });
    } catch (error) {
      set({ dashboardLoading: false });
      console.error('Error fetching dashboard:', error);
    }
  },

  // ==================== DEFAULTS ACTIONS ====================

  // Fetch defaults
  fetchDefaults: async () => {
    try {
      const data = await tasksApi.getDefaults();
      set({ defaults: data });
    } catch (error) {
      console.error('Error fetching defaults:', error);
    }
  },

  // ==================== MODAL ACTIONS ====================

  // Task Modal
  openTaskModal: (task = null) => {
    set({ isTaskModalOpen: true, selectedTask: task });
  },
  closeTaskModal: () => {
    set({ isTaskModalOpen: false, selectedTask: null });
  },

  // Team Modal
  openTeamModal: () => set({ isTeamModalOpen: true }),
  closeTeamModal: () => set({ isTeamModalOpen: false }),

  // Owner Modal
  openOwnerModal: () => set({ isOwnerModalOpen: true }),
  closeOwnerModal: () => set({ isOwnerModalOpen: false }),

  // Delete Modal
  openDeleteModal: (task) => {
    set({ isDeleteModalOpen: true, selectedTask: task });
  },
  closeDeleteModal: () => {
    set({ isDeleteModalOpen: false, selectedTask: null });
  },

  // Comment Modal (for Done status)
  openCommentModal: (pendingData) => {
    set({ isCommentModalOpen: true, pendingStatusChange: pendingData });
  },
  closeCommentModal: () => {
    set({ isCommentModalOpen: false, pendingStatusChange: null });
  },

  // ==================== INITIALIZE ====================

  // Initialize app - fetch all data
  initializeApp: async () => {
    const { fetchTasks, fetchTeams, fetchOwners, fetchDashboard, fetchDefaults } = get();
    
    await Promise.all([
      fetchDefaults(),
      fetchTeams(),
      fetchOwners(),
    ]);
    
    await Promise.all([
      fetchTasks(),
      fetchDashboard(),
    ]);
  },
}));

export default useStore;