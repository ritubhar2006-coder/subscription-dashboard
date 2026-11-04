import { Router } from 'express';
import batchesRoutes from './batches.js';
import starterRoutes from './starter.js';
import routesRoutes from './routes.js';
import grainsRoutes from './grains.js';
import subscriptionsRoutes from './subscriptions.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Levain & Crumb Bakehouse Operations API'
  });
});

router.use('/batches', batchesRoutes);
router.use('/starter', starterRoutes);
router.use('/routes', routesRoutes);
router.use('/grains', grainsRoutes);
router.use('/subscriptions', subscriptionsRoutes);

export default router;
