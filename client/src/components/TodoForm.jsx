import { useState } from 'react';

function TodoForm({ onAdd, loading }) {
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd(text);
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={120}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !text.trim()}>
        Agregar
      </button>
    </form>
  );
}

export default TodoForm;
