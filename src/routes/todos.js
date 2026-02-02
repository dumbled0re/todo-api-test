const express = require('express');
const router = express.Router();

// GET /todos - List all todos
router.get('/', async (req, res, next) => {
  try {
    const todos = await req.prisma.todo.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(todos);
  } catch (error) {
    next(error);
  }
});

// GET /todos/:id - Get a single todo
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const todo = await req.prisma.todo.findUnique({
      where: { id: parseInt(id, 10) }
    });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(todo);
  } catch (error) {
    next(error);
  }
});

// POST /todos - Create a new todo
router.post('/', async (req, res, next) => {
  try {
    const { title, completed = false } = req.body;

    // Validate required field
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Title is required and must be a non-empty string'
      });
    }

    const todo = await req.prisma.todo.create({
      data: {
        title: title.trim(),
        completed: Boolean(completed)
      }
    });

    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
});

// PUT /todos/:id - Update a todo
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    // Build update data with only provided fields
    const updateData = {};
    if (title !== undefined) {
      updateData.title = title;
    }
    if (completed !== undefined) {
      updateData.completed = completed;
    }

    // Check if todo exists
    const existingTodo = await req.prisma.todo.findUnique({
      where: { id: parseInt(id, 10) }
    });

    if (!existingTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const todo = await req.prisma.todo.update({
      where: { id: parseInt(id, 10) },
      data: updateData
    });

    res.json(todo);
  } catch (error) {
    next(error);
  }
});

// DELETE /todos/:id - Delete a todo
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if todo exists
    const todo = await req.prisma.todo.findUnique({
      where: { id: parseInt(id, 10) }
    });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    await req.prisma.todo.delete({
      where: { id: parseInt(id, 10) }
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
