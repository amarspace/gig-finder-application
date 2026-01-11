import { Request, Response, NextFunction } from 'express';
import { scrapingService } from '../services/ScrapingService';
import { getScraperNames, ScraperName } from '../scrapers';

export const scrapeAll = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const results = await scrapingService.scrapeAll();
    res.json({
      message: 'Scraping completed',
      results,
    });
  } catch (error) {
    next(error);
  }
};

export const scrapeSource = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const source = req.params.source as ScraperName;
    const validSources = getScraperNames();

    if (!validSources.includes(source)) {
      res.status(400).json({
        error: 'Invalid source',
        validSources,
      });
      return;
    }

    const result = await scrapingService.scrapeSource(source);
    res.json({
      message: `Scraping completed for ${source}`,
      result,
    });
  } catch (error) {
    next(error);
  }
};

export const getScrapingSources = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const sources = getScraperNames();
    res.json({ sources });
  } catch (error) {
    next(error);
  }
};

export const getRecentJobs = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const jobs = await scrapingService.getRecentJobs(limit);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

export const getJobById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const job = await scrapingService.getJobById(req.params.id);
    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }
    res.json(job);
  } catch (error) {
    next(error);
  }
};

export const getJobsBySource = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const source = req.params.source;
    const limit = parseInt(req.query.limit as string) || 10;
    const jobs = await scrapingService.getJobsBySource(source, limit);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};
