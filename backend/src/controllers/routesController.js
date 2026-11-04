import { dbService } from '../db/db.js';

export const routesController = {
  getAll: (req, res, next) => {
    try {
      const routes = dbService.getRoutes();
      res.json({ success: true, data: routes });
    } catch (err) {
      next(err);
    }
  },

  advance: (req, res, next) => {
    try {
      const { id } = req.params;
      const updated = dbService.advanceRoute(id);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Route not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
};
