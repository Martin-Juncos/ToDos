const { randomUUID } = require('node:crypto');

function createId() {
  if (typeof randomUUID === 'function') {
    return randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createTodo(text) {
  return {
    id: createId(),
    text,
    completed: false,
    createdAt: new Date().toISOString()
  };
}

let todos = [
  createTodo('Preparar entorno de Node.js y React'),
  createTodo('Crear primer endpoint GET /api/todos'),
  createTodo('Implementar filtros en el frontend')
];

todos[2].completed = true;

function getAllTodos() {
  return [...todos];
}

function getTodoById(id) {
  return todos.find((todo) => todo.id === id) || null;
}

function addTodo(text) {
  const newTodo = createTodo(text);
  todos = [...todos, newTodo];
  return newTodo;
}

function replaceTodo(id, todoData) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index === -1) {
    return null;
  }

  const updatedTodo = {
    ...todos[index],
    text: todoData.text,
    completed: todoData.completed
  };

  todos = todos.map((todo, i) => (i === index ? updatedTodo : todo));
  return updatedTodo;
}

function updateTodoCompleted(id, completed) {
  const todo = getTodoById(id);
  if (!todo) {
    return null;
  }

  const updatedTodo = {
    ...todo,
    completed
  };

  todos = todos.map((item) => (item.id === id ? updatedTodo : item));
  return updatedTodo;
}

function removeTodo(id) {
  const exists = getTodoById(id);
  if (!exists) {
    return false;
  }

  todos = todos.filter((todo) => todo.id !== id);
  return true;
}

module.exports = {
  getAllTodos,
  getTodoById,
  addTodo,
  replaceTodo,
  updateTodoCompleted,
  removeTodo
};
