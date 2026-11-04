import { Router } from 'express';
import { batchesController } from '../controllers/batchesController.js';

const router = Router();

router.get('/', batchesController.getAll);
router.get('/:id', batchesController.getById);
router.post('/', batchesController.create);
router.patch('/:id/fold', batchesController.logFold);

export default router;
