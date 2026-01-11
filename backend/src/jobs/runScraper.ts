import dotenv from 'dotenv';
dotenv.config();

import { connectDatabase } from '../config/database';
import { scrapingService } from '../services/ScrapingService';
import { getScraperNames, ScraperName } from '../scrapers';
import { logger } from '../utils/logger';

const run = async (): Promise<void> => {
  const args = process.argv.slice(2);
  const source = args[0] as ScraperName | undefined;

  try {
    await connectDatabase();

    if (source) {
      const validSources = getScraperNames();
      if (!validSources.includes(source)) {
        logger.error(`Invalid source: ${source}. Valid sources: ${validSources.join(', ')}`);
        process.exit(1);
      }

      logger.info(`Running scraper for: ${source}`);
      const result = await scrapingService.scrapeSource(source);
      logger.info('Result:', result);
    } else {
      logger.info('Running all scrapers');
      const results = await scrapingService.scrapeAll();
      logger.info('Results:', results);
    }

    process.exit(0);
  } catch (error) {
    logger.error('Scraping failed:', error);
    process.exit(1);
  }
};

run();
