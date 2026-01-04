const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Simple in-memory data store
let todos = [
  { id: 1, title: 'Learn New Relic APM', completed: false },
  { id: 2, title: 'Set up monitoring', completed: false },
  { id: 3, title: 'Analyze performance', completed: false }
];

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the New Relic Learning API!',
    endpoints: {
      'GET /': 'This help message',
      'GET /api/todos': 'Get all todos',
      'GET /api/todos/:id': 'Get a specific todo',
      'POST /api/todos': 'Create a new todo',
      'PUT /api/todos/:id': 'Update a todo',
      'DELETE /api/todos/:id': 'Delete a todo',
      'GET /api/slow': 'Simulated slow endpoint (for testing APM)',
      'GET /api/error': 'Simulated error endpoint (for testing APM)',
      'GET /api/random': 'Random response time endpoint'
    }
  });
});

// Get all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// Get a specific todo
app.get('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  res.json(todo);
});

// Create a new todo
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  const newTodo = {
    id: todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1,
    title,
    completed: false
  };
  
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Update a todo
app.put('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  const { title, completed } = req.body;
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  
  res.json(todo);
});

// Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  const deleted = todos.splice(index, 1);
  res.json(deleted[0]);
});

// Slow endpoint - useful for testing APM response time tracking
app.get('/api/slow', async (req, res) => {
  const delay = parseInt(req.query.delay) || 2000;
  await new Promise(resolve => setTimeout(resolve, delay));
  res.json({ 
    message: 'This was a slow response',
    delay: `${delay}ms`
  });
});

// Error endpoint - useful for testing APM error tracking
app.get('/api/error', (req, res) => {
  const errorType = req.query.type || 'generic';
  
  if (errorType === 'throw') {
    throw new Error('This is a thrown error for APM testing');
  }
  
  res.status(500).json({ 
    error: 'Simulated server error',
    type: errorType
  });
});

// Random response time - useful for seeing varied metrics
app.get('/api/random', async (req, res) => {
  const delay = Math.floor(Math.random() * 1000) + 100;
  await new Promise(resolve => setTimeout(resolve, delay));
  res.json({
    message: 'Random delay response',
    delay: `${delay}ms`,
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Ready for New Relic APM integration!`);
});

