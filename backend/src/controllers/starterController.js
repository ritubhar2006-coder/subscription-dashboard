import { dbService } from '../db/db.js';

export const starterController = {
  get: (req, res, next) => {
    try {
      const starter = dbService.getStarter();
      res.json({ success: true, data: starter });
    } catch (err) {
      next(err);
    }
  },

  logReading: (req, res, next) => {
    try {
      const { ph, riseMultiplier, chamberTemp } = req.body || {};
      const updated = dbService.updateStarterReading({ ph, riseMultiplier, chamberTemp });
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
};
