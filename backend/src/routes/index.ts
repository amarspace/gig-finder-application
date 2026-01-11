import { Router } from 'express';
import eventRoutes from './eventRoutes';
import scrapingRoutes from './scrapingRoutes';

const router = Router();

router.use('/events', eventRoutes);
router.use('/scraping', scrapingRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
