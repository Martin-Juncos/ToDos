const FILTERS = ['all', 'active', 'completed'];

function TodoFilters({ currentFilter, onChange }) {
  return (
    <div className="filters">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          className={currentFilter === filter ? 'active' : ''}
          onClick={() => onChange(filter)}
          type="button"
        >
          {filter === 'all' ? 'Todas' : filter === 'active' ? 'Activas' : 'Completadas'}
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;
