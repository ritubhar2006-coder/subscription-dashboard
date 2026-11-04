import { dbService } from '../db/db.js';

export const subscriptionsController = {
  getSubscriptions: (req, res, next) => {
    try {
      const subscriptions = dbService.getSubscriptions();
      res.json({ success: true, data: subscriptions });
    } catch (err) {
      next(err);
    }
  },

  getNotes: (req, res, next) => {
    try {
      const notes = dbService.getNotes();
      res.json({ success: true, data: notes });
    } catch (err) {
      next(err);
    }
  }
};
