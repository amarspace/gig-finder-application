import { Router } from 'express';
import {
  scrapeAll,
  scrapeSource,
  getScrapingSources,
  getRecentJobs,
  getJobById,
  getJobsBySource,
} from '../controllers/scrapingController';

const router = Router();

router.get('/sources', getScrapingSources);
router.post('/run', scrapeAll);
router.post('/run/:source', scrapeSource);
router.get('/jobs', getRecentJobs);
router.get('/jobs/:id', getJobById);
router.get('/jobs/source/:source', getJobsBySource);

export default router;
