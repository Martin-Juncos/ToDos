const {
  getAllTodos,
  getTodoById,
  addTodo,
  replaceTodo,
  updateTodoCompleted,
  removeTodo
} = require('../data/todos.store');

function createHttpError(status, code, message, details) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  error.details = details;
  return error;
}

function validateText(text) {
  if (typeof text !== 'string') {
    return 'El campo "text" debe ser string.';
  }

  const trimmed = text.trim();
  if (!trimmed) {
    return 'El campo "text" es requerido.';
  }

  if (trimmed.length < 2) {
    return 'El campo "text" debe tener al menos 2 caracteres.';
  }

  if (trimmed.length > 120) {
    return 'El campo "text" debe tener como máximo 120 caracteres.';
  }

  return null;
}

function validateCompleted(completed) {
  if (typeof completed !== 'boolean') {
    return 'El campo "completed" debe ser boolean.';
  }

  return null;
}

function listTodos(req, res) {
  res.status(200).json({ data: getAllTodos() });
}

function createTodo(req, res, next) {
  try {
    const { text } = req.body;
    const textError = validateText(text);

    if (textError) {
      throw createHttpError(400, 'VALIDATION_ERROR', 'Error de validación.', { text: textError });
    }

    const todo = addTodo(text.trim());
    res.status(201).json({ data: todo });
  } catch (error) {
    next(error);
  }
}

function updateTodo(req, res, next) {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;

    if (!getTodoById(id)) {
      throw createHttpError(404, 'TODO_NOT_FOUND', 'No se encontró la tarea solicitada.');
    }

    const textError = validateText(text);
    const completedError = validateCompleted(completed);

    if (textError || completedError) {
      throw createHttpError(400, 'VALIDATION_ERROR', 'Error de validación.', {
        ...(textError ? { text: textError } : {}),
        ...(completedError ? { completed: completedError } : {})
      });
    }

    const todo = replaceTodo(id, { text: text.trim(), completed });
    res.status(200).json({ data: todo });
  } catch (error) {
    next(error);
  }
}

function patchTodo(req, res, next) {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (!getTodoById(id)) {
      throw createHttpError(404, 'TODO_NOT_FOUND', 'No se encontró la tarea solicitada.');
    }

    const completedError = validateCompleted(completed);
    if (completedError) {
      throw createHttpError(400, 'VALIDATION_ERROR', 'Error de validación.', { completed: completedError });
    }

    const todo = updateTodoCompleted(id, completed);
    res.status(200).json({ data: todo });
  } catch (error) {
    next(error);
  }
}

function deleteTodo(req, res, next) {
  try {
    const { id } = req.params;
    const removed = removeTodo(id);

    if (!removed) {
      throw createHttpError(404, 'TODO_NOT_FOUND', 'No se encontró la tarea solicitada.');
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listTodos,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo
};
