const express = require('express');
const { PrismaClient } = require('@prisma/client');
const updateTodoRouter = require('./routes/updateTodo');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Make prisma available to routes via app.locals
app.locals.prisma = prisma;

// Middleware
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Routes will be added here by each worktree branch
// GET /todos - get-all branch
// GET /todos/:id - get-one branch
// POST /todos - post branch
// PUT /todos/:id - put branch
// DELETE /todos/:id - delete branch

// PUT /todos/:id - Update a todo
app.use(updateTodoRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

module.exports = { app, prisma };
