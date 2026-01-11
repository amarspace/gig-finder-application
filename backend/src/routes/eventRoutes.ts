import { Router } from 'express';
import {
  getEvents,
  getEventById,
  getUpcomingEvents,
  getEventStats,
  deleteOldEvents,
} from '../controllers/eventController';

const router = Router();

router.get('/', getEvents);
router.get('/upcoming', getUpcomingEvents);
router.get('/stats', getEventStats);
router.get('/:id', getEventById);
router.delete('/cleanup', deleteOldEvents);

export default router;
