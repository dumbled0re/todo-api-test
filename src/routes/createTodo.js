const express = require('express');
const router = express.Router();

/**
 * POST /todos - Create a new todo
 *
 * Request body:
 *   - title: string (required)
 *   - completed: boolean (optional, defaults to false)
 *
 * Response:
 *   - 201: Created todo object
 *   - 400: Missing required title field
 */
const createTodo = (prisma) => {
  router.post('/todos', async (req, res, next) => {
    try {
      const { title, completed = false } = req.body;

      // Validate required field
      if (!title || typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({
          error: 'Bad Request',
          message: 'Title is required and must be a non-empty string'
        });
      }

      // Create todo in database
      const todo = await prisma.todo.create({
        data: {
          title: title.trim(),
          completed: Boolean(completed)
        }
      });

      // Return created todo with 201 status
      res.status(201).json(todo);
    } catch (error) {
      next(error);
    }
  });

  return router;
};

module.exports = createTodo;
