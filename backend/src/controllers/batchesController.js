import { dbService } from '../db/db.js';

export const batchesController = {
  getAll: (req, res, next) => {
    try {
      const batches = dbService.getBatches();
      res.json({ success: true, data: batches });
    } catch (err) {
      next(err);
    }
  },

  getById: (req, res, next) => {
    try {
      const { id } = req.params;
      const batch = dbService.getBatchById(id);
      if (!batch) {
        return res.status(404).json({ success: false, error: 'Batch not found' });
      }
      res.json({ success: true, data: batch });
    } catch (err) {
      next(err);
    }
  },

  create: (req, res, next) => {
    try {
      const { name, hydration, grain, boules, coreTemp, location } = req.body || {};
      if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ success: false, error: 'A valid batch name is required' });
      }
      const newBatch = dbService.addBatch({ name, hydration, grain, boules, coreTemp, location });
      res.status(201).json({ success: true, data: newBatch });
    } catch (err) {
      next(err);
    }
  },

  logFold: (req, res, next) => {
    try {
      const { id } = req.params;
      const updated = dbService.logFold(id);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Batch not found' });
      }
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
};
