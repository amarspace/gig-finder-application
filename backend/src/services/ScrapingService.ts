import { getScraper, getAllScrapers, getScraperNames, ScraperName } from '../scrapers';
import { ScrapingJob, IScrapingJob } from '../models/ScrapingJob';
import { eventService } from './EventService';
import { logger } from '../utils/logger';

export interface ScrapingResult {
  source: string;
  eventsFound: number;
  eventsCreated: number;
  eventsUpdated: number;
  errors: string[];
  duration: number;
}

export class ScrapingService {
  async scrapeSource(source: ScraperName): Promise<ScrapingResult> {
    const startTime = Date.now();
    const result: ScrapingResult = {
      source,
      eventsFound: 0,
      eventsCreated: 0,
      eventsUpdated: 0,
      errors: [],
      duration: 0,
    };

    const job = await this.createJob(source);

    try {
      logger.info(`[ScrapingService] Starting scrape for ${source}`);
      await this.updateJobStatus(job, 'running');

      const scraper = getScraper(source);
      const events = await scraper.scrape();
      result.eventsFound = events.length;

      for (const event of events) {
        try {
          const { created } = await eventService.createOrUpdate(event, source);
          if (created) {
            result.eventsCreated++;
          } else {
            result.eventsUpdated++;
          }
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : String(error);
          result.errors.push(`Failed to save event "${event.title}": ${errorMsg}`);
          logger.error(`[ScrapingService] Error saving event:`, error);
        }
      }

      result.duration = Date.now() - startTime;
      await this.completeJob(job, result);

      logger.info(
        `[ScrapingService] Completed ${source}: ${result.eventsFound} found, ${result.eventsCreated} created, ${result.eventsUpdated} updated`
      );
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      result.errors.push(`Scraping failed: ${errorMsg}`);
      result.duration = Date.now() - startTime;
      await this.failJob(job, errorMsg);
      logger.error(`[ScrapingService] Scraping failed for ${source}:`, error);
    }

    return result;
  }

  async scrapeAll(): Promise<ScrapingResult[]> {
    const results: ScrapingResult[] = [];
    const sources = getScraperNames();

    logger.info(`[ScrapingService] Starting full scrape for ${sources.length} sources`);

    for (const source of sources) {
      try {
        const result = await this.scrapeSource(source);
        results.push(result);
      } catch (error) {
        logger.error(`[ScrapingService] Failed to scrape ${source}:`, error);
        results.push({
          source,
          eventsFound: 0,
          eventsCreated: 0,
          eventsUpdated: 0,
          errors: [error instanceof Error ? error.message : String(error)],
          duration: 0,
        });
      }
    }

    const totalFound = results.reduce((sum, r) => sum + r.eventsFound, 0);
    const totalCreated = results.reduce((sum, r) => sum + r.eventsCreated, 0);
    const totalUpdated = results.reduce((sum, r) => sum + r.eventsUpdated, 0);

    logger.info(
      `[ScrapingService] Full scrape completed: ${totalFound} found, ${totalCreated} created, ${totalUpdated} updated`
    );

    return results;
  }

  async getRecentJobs(limit = 10): Promise<IScrapingJob[]> {
    return ScrapingJob.find().sort({ createdAt: -1 }).limit(limit).exec();
  }

  async getJobById(id: string): Promise<IScrapingJob | null> {
    return ScrapingJob.findById(id).exec();
  }

  async getJobsBySource(source: string, limit = 10): Promise<IScrapingJob[]> {
    return ScrapingJob.find({ source }).sort({ createdAt: -1 }).limit(limit).exec();
  }

  private async createJob(source: string): Promise<IScrapingJob> {
    const job = new ScrapingJob({
      source,
      status: 'pending',
    });
    return job.save();
  }

  private async updateJobStatus(
    job: IScrapingJob,
    status: 'pending' | 'running' | 'completed' | 'failed'
  ): Promise<void> {
    job.status = status;
    if (status === 'running') {
      job.startedAt = new Date();
    }
    await job.save();
  }

  private async completeJob(job: IScrapingJob, result: ScrapingResult): Promise<void> {
    job.status = 'completed';
    job.completedAt = new Date();
    job.eventsFound = result.eventsFound;
    job.eventsCreated = result.eventsCreated;
    job.eventsUpdated = result.eventsUpdated;
    job.errorMessages = result.errors;
    job.duration = result.duration;
    await job.save();
  }

  private async failJob(job: IScrapingJob, error: string): Promise<void> {
    job.status = 'failed';
    job.completedAt = new Date();
    job.errorMessages = [error];
    if (job.startedAt) {
      job.duration = Date.now() - job.startedAt.getTime();
    }
    await job.save();
  }
}

export const scrapingService = new ScrapingService();
export default scrapingService;
