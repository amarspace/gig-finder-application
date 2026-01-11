import cron from 'node-cron';
import { scrapingService } from '../services/ScrapingService';
import { eventService } from '../services/EventService';
import { config } from '../config';
import { logger } from '../utils/logger';

let scrapingTask: cron.ScheduledTask | null = null;
let cleanupTask: cron.ScheduledTask | null = null;

export const startScheduler = (): void => {
  const intervalHours = config.scraping.intervalHours;

  scrapingTask = cron.schedule(`0 */${intervalHours} * * *`, async () => {
    logger.info('[Scheduler] Starting scheduled scraping job');
    try {
      const results = await scrapingService.scrapeAll();
      const totalFound = results.reduce((sum, r) => sum + r.eventsFound, 0);
      const totalCreated = results.reduce((sum, r) => sum + r.eventsCreated, 0);
      logger.info(
        `[Scheduler] Scraping completed: ${totalFound} found, ${totalCreated} created`
      );
    } catch (error) {
      logger.error('[Scheduler] Scraping job failed:', error);
    }
  });

  cleanupTask = cron.schedule('0 3 * * *', async () => {
    logger.info('[Scheduler] Starting cleanup job');
    try {
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const deleted = await eventService.deleteOldEvents(thirtyDaysAgo);
      logger.info(`[Scheduler] Cleanup completed: ${deleted} old events deleted`);
    } catch (error) {
      logger.error('[Scheduler] Cleanup job failed:', error);
    }
  });

  logger.info(`[Scheduler] Started with ${intervalHours}h scraping interval`);
};

export const stopScheduler = (): void => {
  if (scrapingTask) {
    scrapingTask.stop();
    scrapingTask = null;
  }
  if (cleanupTask) {
    cleanupTask.stop();
    cleanupTask = null;
  }
  logger.info('[Scheduler] Stopped');
};

export const runNow = async (): Promise<void> => {
  logger.info('[Scheduler] Running immediate scrape');
  await scrapingService.scrapeAll();
};

export default { startScheduler, stopScheduler, runNow };
