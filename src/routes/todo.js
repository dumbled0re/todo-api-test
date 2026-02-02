const express = require('express');

const router = express.Router();

/**
 * GET /todos/:id
 * Returns a single todo by ID
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const todo = await req.prisma.todo.findUnique({
      where: { id: parseInt(id, 10) },
    });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(todo);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
