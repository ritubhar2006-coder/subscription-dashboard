import { Router } from 'express';
import { routesController } from '../controllers/routesController.js';

const router = Router();

router.get('/', routesController.getAll);
router.patch('/:id/advance', routesController.advance);

export default router;
