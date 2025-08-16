// Import required dependencies
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

// Enable Cross-Origin Resource Sharing (CORS) so the frontend can communicate with this API
app.use(cors());
// Enable JSON parsing for incoming request bodies
app.use(express.json());

// In-memory array to store todos (non-persistent; resets on server restart)
let todos = [];

/**
 * GET /api/todos
 * Returns the full list of todos.
 */
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

/**
 * POST /api/todos
 * Creates a new todo item and returns it.
 * - id: Generated using current timestamp (string)
 * - text: Provided by the client
 * - completed: Defaults to false
 */
app.post('/api/todos', (req, res) => {
  const newTodo = {
    id: Date.now().toString(),
    text: req.body.text,
    completed: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

/**
 * PUT /api/todos/:id
 * Updates the 'completed' status of an existing todo by ID.
 * Responds with 404 if the todo is not found.
 */
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = completed;
    res.json(todo);
  } else {
    res.status(404).json({ error: 'Todo not found' });
  }
});

/**
 * DELETE /api/todos/:id
 * Removes a todo by ID.
 * Returns 204 No Content on success.
 */
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter(t => t.id !== id);
  res.status(204).send();
});

// Start the server
app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
