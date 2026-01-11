import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice } from '../../utils/helpers';

export class SongkickScraper extends BaseScraper {
  constructor() {
    super('songkick', 'https://www.songkick.com');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const metroAreas = [
        { name: 'Kyiv', id: '31717' },
        { name: 'Lviv', id: '31716' },
        { name: 'Odesa', id: '31725' },
      ];

      for (const metro of metroAreas) {
        try {
          const metroEvents = await this.scrapeMetroArea(metro);
          events.push(...metroEvents);
          await this.delay();
        } catch (error) {
          logger.error(`[${this.name}] Error scraping ${metro.name}:`, error);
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

  private async scrapeMetroArea(metro: { name: string; id: string }): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];
    const url = `/metro-areas/${metro.id}-ukraine-${metro.name.toLowerCase()}`;
    const $ = await this.fetchHtml(`${this.baseUrl}${url}`);

    const eventItems = $('li.event-listing, .event-listings li');
    logger.debug(`[${this.name}] Found ${eventItems.length} events in ${metro.name}`);

    eventItems.each((_, element) => {
      try {
        const $item = $(element);

        const artistLink = $item.find('a.event-link, .artists a').first();
        const artistName = cleanText(artistLink.text());
        const eventUrl = artistLink.attr('href') || '';

        const venueName = cleanText($item.find('.venue-name, .location a').first().text());
        const dateText = cleanText($item.find('time').attr('datetime') || $item.find('.date').text());

        if (!artistName) return;

        const date = this.parseSongkickDate(dateText);
        if (!date) return;

        const event: ScrapedEvent = {
          title: artistName,
          artist: artistName,
          venue: venueName || 'TBA',
          date,
          url: eventUrl.startsWith('http') ? eventUrl : `${this.baseUrl}${eventUrl}`,
          sourceId: this.extractEventId(eventUrl),
          location: {
            city: metro.name,
            country: 'Ukraine',
          },
        };

        events.push(event);
      } catch (error) {
        logger.debug(`[${this.name}] Error parsing event item:`, error);
      }
    });

    return events;
  }

  private parseSongkickDate(dateText: string): Date | null {
    if (!dateText) return null;

    const date = new Date(dateText);
    if (!isNaN(date.getTime())) {
      return date;
    }

    return null;
  }

  private extractEventId(url: string): string {
    const match = url.match(/\/concerts\/(\d+)/);
    return match ? match[1] : url;
  }
}

export default SongkickScraper;
