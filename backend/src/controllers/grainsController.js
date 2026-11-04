import { dbService } from '../db/db.js';

export const grainsController = {
  getAll: (req, res, next) => {
    try {
      const grains = dbService.getGrains();
      res.json({ success: true, data: grains });
    } catch (err) {
      next(err);
    }
  }
};
