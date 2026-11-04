import { Router } from 'express';
import { starterController } from '../controllers/starterController.js';

const router = Router();

router.get('/', starterController.get);
router.post('/reading', starterController.logReading);

export default router;
