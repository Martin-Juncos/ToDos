import { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const handleCancel = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  const handleSave = () => {
    onSave(todo.id, draft, todo.completed);
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id, !todo.completed)}
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={120}
        />
      ) : (
        <span className={todo.completed ? 'completed' : ''}>{todo.text}</span>
      )}

      <div className="actions">
        {isEditing ? (
          <>
            <button type="button" onClick={handleSave} disabled={!draft.trim()}>
              Guardar
            </button>
            <button type="button" onClick={handleCancel}>
              Cancelar
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setIsEditing(true)}>
            Editar
          </button>
        )}

        <button type="button" onClick={() => onDelete(todo.id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
