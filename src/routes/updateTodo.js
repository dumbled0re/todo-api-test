const express = require('express');

const router = express.Router();

/**
 * PUT /todos/:id - Update a todo
 * Request body: { title?: string, completed?: boolean }
 * Response: { id, title, completed, createdAt, updatedAt }
 */
router.put('/todos/:id', async (req, res, next) => {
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

    // Check if todo exists first
    const existingTodo = await req.app.locals.prisma.todo.findUnique({
      where: { id: parseInt(id, 10) },
    });

    if (!existingTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    // Update the todo
    const todo = await req.app.locals.prisma.todo.update({
      where: { id: parseInt(id, 10) },
      data: updateData,
    });

    res.json(todo);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
