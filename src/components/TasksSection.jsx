import FilterBar from './FilterBar';
import TasksTable from './TasksTable';

function TasksSection() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Tasks</h2>
      <FilterBar />
      <TasksTable />
    </section>
  );
}

export default TasksSection;