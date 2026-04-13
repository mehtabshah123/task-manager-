const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Dummy database
let tasks = [];

// GET - fetch all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST - add new task
app.post('/tasks', (req, res) => {
  const task = req.body;
  tasks.push(task);
  res.json({ message: "Task added", task });
});

// DELETE - delete task
app.delete('/tasks/:id', (req, res) => {
  const id = req.params.id;
  tasks.splice(id, 1);
  res.json({ message: "Task deleted" });
});

// Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});