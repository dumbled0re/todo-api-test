const express = require('express');

const router = express.Router();

// DELETE /todos/:id - Delete a todo
router.delete('/todos/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if todo exists
    const todo = await req.prisma.todo.findUnique({
      where: { id: parseInt(id, 10) },
    });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    // Delete the todo
    await req.prisma.todo.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
