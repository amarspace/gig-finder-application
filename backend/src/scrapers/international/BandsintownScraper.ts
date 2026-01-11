import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice } from '../../utils/helpers';

export class BandsintownScraper extends BaseScraper {
  constructor() {
    super('bandsintown', 'https://www.bandsintown.com');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const cities = [
        { name: 'Kyiv', path: '/c/kyiv-ukraine' },
        { name: 'Lviv', path: '/c/lviv-ukraine' },
        { name: 'Odesa', path: '/c/odesa-ukraine' },
        { name: 'Kharkiv', path: '/c/kharkiv-ukraine' },
      ];

      for (const city of cities) {
        try {
          const cityEvents = await this.scrapeCityPage(city);
          events.push(...cityEvents);
          await this.delay();
        } catch (error) {
          logger.error(`[${this.name}] Error scraping ${city.name}:`, error);
        }
      }

      logger.info(`[${this.name}] Scraped ${events.length} events total`);
    } catch (error) {
      logger.error(`[${this.name}] Scraping failed:`, error);
    } finally {
      await this.closeBrowser();
    }

    return events;
  }

  private async scrapeCityPage(city: { name: string; path: string }): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];
    const $ = await this.fetchWithPuppeteer(`${this.baseUrl}${city.path}`);

    const eventRows = $('.event-list-row, [class*="EventListRow"]');
    logger.debug(`[${this.name}] Found ${eventRows.length} events in ${city.name}`);

    eventRows.each((_, element) => {
      try {
        const $row = $(element);

        const artistName = cleanText($row.find('[class*="ArtistName"], .artist-name').text());
        const venueName = cleanText($row.find('[class*="VenueName"], .venue-name').text());
        const dateText = cleanText($row.find('[class*="EventDate"], .event-date').text());
        const url = $row.find('a').first().attr('href') || '';

        if (!artistName || !venueName) return;

        const date = this.parseBandsintownDate(dateText);
        if (!date) return;

        const event: ScrapedEvent = {
          title: artistName,
          artist: artistName,
          venue: venueName,
          date,
          url: url.startsWith('http') ? url : `${this.baseUrl}${url}`,
          sourceId: this.extractEventId(url),
          location: {
            city: city.name,
            country: 'Ukraine',
          },
        };

        events.push(event);
      } catch (error) {
        logger.debug(`[${this.name}] Error parsing event row:`, error);
      }
    });

    return events;
  }

  private parseBandsintownDate(dateText: string): Date | null {
    if (!dateText) return null;

    const months: Record<string, number> = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
    };

    const match = dateText.toLowerCase().match(/(\w{3})\s*(\d{1,2})/);
    if (match) {
      const month = months[match[1]];
      const day = parseInt(match[2]);
      if (month !== undefined && day) {
        const year = new Date().getFullYear();
        const date = new Date(year, month, day);
        if (date < new Date()) {
          date.setFullYear(year + 1);
        }
        return date;
      }
    }

    return null;
  }

  private extractEventId(url: string): string {
    const match = url.match(/\/e\/(\d+)/);
    return match ? match[1] : url;
  }
}

export default BandsintownScraper;
