import { Router } from 'express';
import { grainsController } from '../controllers/grainsController.js';

const router = Router();

router.get('/', grainsController.getAll);

export default router;
