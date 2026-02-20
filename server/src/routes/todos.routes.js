const express = require('express');
const {
  listTodos,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo
} = require('../controllers/todos.controller');

const router = express.Router();

router.get('/', listTodos);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.patch('/:id', patchTodo);
router.delete('/:id', deleteTodo);

module.exports = router;
