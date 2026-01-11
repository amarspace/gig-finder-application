import axios, { AxiosInstance } from 'axios';
import * as cheerio from 'cheerio';
import puppeteer, { Browser, Page } from 'puppeteer';
import { config } from '../../config';
import { logger } from '../../utils/logger';
import { sleep } from '../../utils/helpers';
import { IEvent } from '../../models/Event';

export interface ScrapedEvent {
  title: string;
  artist?: string;
  venue: string;
  date: Date;
  endDate?: Date;
  price?: {
    min?: number;
    max?: number;
    currency: string;
  };
  sourceId?: string;
  url: string;
  imageUrl?: string;
  description?: string;
  location: {
    city: string;
    country: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  genre?: string[];
}

export abstract class BaseScraper {
  protected name: string;
  protected baseUrl: string;
  protected axios: AxiosInstance;
  protected browser: Browser | null = null;

  constructor(name: string, baseUrl: string) {
    this.name = name;
    this.baseUrl = baseUrl;
    this.axios = axios.create({
      baseURL: baseUrl,
      timeout: 30000,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9,uk;q=0.8',
      },
    });
  }

  abstract scrape(): Promise<ScrapedEvent[]>;

  protected async fetchHtml(url: string): Promise<cheerio.CheerioAPI> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= config.scraping.maxRetries; attempt++) {
      try {
        logger.debug(`[${this.name}] Fetching ${url} (attempt ${attempt})`);
        const response = await this.axios.get(url);
        return cheerio.load(response.data);
      } catch (error) {
        lastError = error as Error;
        logger.warn(`[${this.name}] Fetch failed (attempt ${attempt}): ${lastError.message}`);
        if (attempt < config.scraping.maxRetries) {
          await sleep(config.scraping.requestDelayMs * attempt);
        }
      }
    }

    throw lastError;
  }

  protected async initBrowser(): Promise<Browser> {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: config.puppeteer.headless,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
    }
    return this.browser;
  }

  protected async fetchWithPuppeteer(url: string): Promise<cheerio.CheerioAPI> {
    const browser = await this.initBrowser();
    const page = await browser.newPage();

    try {
      await page.setUserAgent(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      );
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      const content = await page.content();
      return cheerio.load(content);
    } finally {
      await page.close();
    }
  }

  protected async closeBrowser(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  protected async delay(): Promise<void> {
    await sleep(config.scraping.requestDelayMs);
  }

  public getName(): string {
    return this.name;
  }

  public getBaseUrl(): string {
    return this.baseUrl;
  }
}

export default BaseScraper;
