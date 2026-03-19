const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [];
let nextId = 1;

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTask = {
    id: nextId++,
    title: title.trim()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  res.json(task);
});

app.patch('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const updates = req.body;
  if (updates.title !== undefined) {
    if (!updates.title || updates.title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }
    tasks[taskIndex].title = updates.title.trim();
  }

  res.json(tasks[taskIndex]);
});

app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
  console.log(`Тестові ендпоінти:`);
  console.log(`   GET    http://localhost:${PORT}/tasks`);
  console.log(`   POST   http://localhost:${PORT}/tasks`);
  console.log(`   GET    http://localhost:${PORT}/tasks/1`);
  console.log(`   PATCH  http://localhost:${PORT}/tasks/1`);
  console.log(`   DELETE http://localhost:${PORT}/tasks/1`);
});
