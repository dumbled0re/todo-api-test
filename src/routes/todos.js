const express = require('express');
const router = express.Router();

// GET /todos - List all todos
const getAllTodos = (prisma) => {
  return async (req, res, next) => {
    try {
      const todos = await prisma.todo.findMany({
        orderBy: { createdAt: 'desc' }
      });
      res.json(todos);
    } catch (error) {
      next(error);
    }
  };
};

// Export a function that takes prisma and returns configured router
module.exports = (prisma) => {
  router.get('/', getAllTodos(prisma));
  return router;
};
