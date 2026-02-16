import { FiFilter, FiX } from 'react-icons/fi';
import useStore from '../store/useStore';

function FilterBar() {
  const { 
    filters, 
    setFilters, 
    clearFilters,
    teams, 
    owners, 
    defaults,
    fetchTasks,
    fetchDashboard 
  } = useStore();

  const handleFilterChange = (key, value) => {
    setFilters({ [key]: value });
  };

  const applyFilters = () => {
    fetchTasks();
    fetchDashboard();
  };

  const handleClearFilters = () => {
    clearFilters();
    setTimeout(() => {
      fetchTasks();
      fetchDashboard();
    }, 0);
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <FiFilter className="w-5 h-5 text-gray-500" />
        <h3 className="font-medium text-slate-800">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="ml-auto flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
          >
            <FiX className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Team Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Team
          </label>
          <select
            value={filters.team}
            onChange={(e) => handleFilterChange('team', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
          >
            <option value="">All Teams</option>
            {teams.map((team) => (
              <option key={team.id} value={team.name}>
                {team.name}
              </option>
            ))}
          </select>
        </div>

        {/* Owner Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Task Owner
          </label>
          <select
            value={filters.task_owner}
            onChange={(e) => handleFilterChange('task_owner', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
          >
            <option value="">All Owners</option>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.name}>
                {owner.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
          >
            <option value="">All Statuses</option>
            {defaults?.available_statuses?.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Year Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Year
          </label>
          <select
            value={filters.year}
            onChange={(e) => handleFilterChange('year', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
          >
            <option value="">All Years</option>
            {defaults?.available_years?.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Quarter Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Quarter
          </label>
          <select
            value={filters.quarter}
            onChange={(e) => handleFilterChange('quarter', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
          >
            <option value="">All Quarters</option>
            {defaults?.available_quarters?.map((quarter) => (
              <option key={quarter} value={quarter}>
                {quarter}
              </option>
            ))}
          </select>
        </div>

        {/* Apply Button */}
        <div className="flex items-end">
          <button
            onClick={applyFilters}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;