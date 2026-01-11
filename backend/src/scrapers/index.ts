import { BaseScraper } from './base/BaseScraper';
import { EventbriteScraper } from './international/EventbriteScraper';
import { BandsintownScraper } from './international/BandsintownScraper';
import { SongkickScraper } from './international/SongkickScraper';
import { KontramarkaScraper } from './ukrainian/KontramarkaScraper';
import { ConcertUAScraper } from './ukrainian/ConcertUAScraper';
import { KarabasScraper } from './ukrainian/KarabasScraper';
import { OttryScraper } from './ukrainian/OttryScraper';

export type ScraperName =
  | 'eventbrite'
  | 'bandsintown'
  | 'songkick'
  | 'kontramarka'
  | 'concertua'
  | 'karabas'
  | 'ottry';

const scraperRegistry: Record<ScraperName, () => BaseScraper> = {
  eventbrite: () => new EventbriteScraper(),
  bandsintown: () => new BandsintownScraper(),
  songkick: () => new SongkickScraper(),
  kontramarka: () => new KontramarkaScraper(),
  concertua: () => new ConcertUAScraper(),
  karabas: () => new KarabasScraper(),
  ottry: () => new OttryScraper(),
};

export const getScraper = (name: ScraperName): BaseScraper => {
  const factory = scraperRegistry[name];
  if (!factory) {
    throw new Error(`Unknown scraper: ${name}`);
  }
  return factory();
};

export const getAllScrapers = (): BaseScraper[] => {
  return Object.values(scraperRegistry).map((factory) => factory());
};

export const getScraperNames = (): ScraperName[] => {
  return Object.keys(scraperRegistry) as ScraperName[];
};

export {
  BaseScraper,
  EventbriteScraper,
  BandsintownScraper,
  SongkickScraper,
  KontramarkaScraper,
  ConcertUAScraper,
  KarabasScraper,
  OttryScraper,
};
