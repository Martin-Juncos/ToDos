import { useEffect, useMemo, useState } from 'react';
import { createTodo, deleteTodo, getTodos, patchTodo, updateTodo } from './api/todosApi';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    setLoading(true);
    setError('');
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar las tareas.');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(text) {
    setError('');
    try {
      const created = await createTodo({ text });
      setTodos((prev) => [...prev, created]);
    } catch (err) {
      setError(err.message || 'No se pudo crear la tarea.');
    }
  }

  async function handleToggle(id, completed) {
    setError('');
    try {
      const updated = await patchTodo(id, { completed });
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
    } catch (err) {
      setError(err.message || 'No se pudo actualizar la tarea.');
    }
  }

  async function handleSave(id, text, completed) {
    setError('');
    try {
      const updated = await updateTodo(id, { text, completed });
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
    } catch (err) {
      setError(err.message || 'No se pudo editar la tarea.');
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('¿Seguro que querés eliminar esta tarea?');
    if (!confirmed) {
      return;
    }

    setError('');
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError(err.message || 'No se pudo eliminar la tarea.');
    }
  }

  const visibleTodos = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return todos.filter((todo) => {
      const byFilter =
        filter === 'all' ||
        (filter === 'active' && !todo.completed) ||
        (filter === 'completed' && todo.completed);

      const bySearch = !normalizedSearch || todo.text.toLowerCase().includes(normalizedSearch);

      return byFilter && bySearch;
    });
  }, [todos, filter, search]);

  const counters = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const active = total - completed;
    return { total, active, completed };
  }, [todos]);

  return (
    <main className="container">
      <h1>To-Do List (React + Express)</h1>

      <TodoForm onAdd={handleAdd} loading={loading} />

      <input
        className="search"
        type="text"
        placeholder="Buscar por texto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TodoFilters currentFilter={filter} onChange={setFilter} />

      <p className="counters">
        Total: <strong>{counters.total}</strong> | Activas: <strong>{counters.active}</strong> |
        Completadas: <strong>{counters.completed}</strong>
      </p>

      {loading && <p className="loading">Cargando tareas...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <TodoList todos={visibleTodos} onToggle={handleToggle} onDelete={handleDelete} onSave={handleSave} />
      )}
    </main>
  );
}

export default App;
