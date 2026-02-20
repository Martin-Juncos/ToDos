import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete, onSave }) {
  if (todos.length === 0) {
    return <p className="empty">No hay tareas para este filtro.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onSave={onSave} />
      ))}
    </ul>
  );
}

export default TodoList;
