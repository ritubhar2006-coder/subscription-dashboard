import { Router } from 'express';
import { subscriptionsController } from '../controllers/subscriptionsController.js';

const router = Router();

router.get('/', subscriptionsController.getSubscriptions);
router.get('/notes', subscriptionsController.getNotes);

export default router;
