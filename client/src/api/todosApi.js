const BASE_URL = 'http://localhost:4000/api/todos';

async function request(path = '', options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json();

  if (!response.ok) {
    const error = new Error(payload?.error?.message || 'Error en la petición');
    error.code = payload?.error?.code;
    error.details = payload?.error?.details;
    throw error;
  }

  return payload.data;
}

export function getTodos() {
  return request();
}

export function createTodo(body) {
  return request('', {
    method: 'POST',
    body: JSON.stringify(body)
  });
}

export function updateTodo(id, body) {
  return request(`/${id}`, {
    method: 'PUT',
    body: JSON.stringify(body)
  });
}

export function patchTodo(id, body) {
  return request(`/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body)
  });
}

export function deleteTodo(id) {
  return request(`/${id}`, {
    method: 'DELETE'
  });
}
