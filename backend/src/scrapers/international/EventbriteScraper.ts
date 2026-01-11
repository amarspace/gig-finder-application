import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice } from '../../utils/helpers';

export class EventbriteScraper extends BaseScraper {
  constructor() {
    super('eventbrite', 'https://www.eventbrite.com');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const searchUrls = [
        '/d/ukraine--kyiv/concerts/',
        '/d/ukraine--lviv/concerts/',
        '/d/ukraine--odesa/concerts/',
      ];

      for (const searchUrl of searchUrls) {
        try {
          const pageEvents = await this.scrapeSearchPage(searchUrl);
          events.push(...pageEvents);
          await this.delay();
        } catch (error) {
          logger.error(`[${this.name}] Error scraping ${searchUrl}:`, error);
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

  private async scrapeSearchPage(searchUrl: string): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];
    const $ = await this.fetchWithPuppeteer(`${this.baseUrl}${searchUrl}`);

    const eventCards = $('[data-testid="event-card"]');
    logger.debug(`[${this.name}] Found ${eventCards.length} event cards on ${searchUrl}`);

    eventCards.each((_, element) => {
      try {
        const $card = $(element);

        const title = cleanText($card.find('h2, h3').first().text());
        const url = $card.find('a').first().attr('href') || '';
        const imageUrl = $card.find('img').first().attr('src');
        const dateText = cleanText($card.find('[data-testid="event-card-date"]').text());
        const venueText = cleanText($card.find('[data-testid="event-card-venue"]').text());
        const priceText = cleanText($card.find('[data-testid="event-card-price"]').text());

        if (!title || !url) return;

        const city = this.extractCityFromUrl(searchUrl);
        const date = this.parseEventbriteDate(dateText);

        if (!date) return;

        const event: ScrapedEvent = {
          title,
          venue: venueText || 'TBA',
          date,
          url: url.startsWith('http') ? url : `${this.baseUrl}${url}`,
          imageUrl,
          price: parsePrice(priceText),
          sourceId: this.extractEventId(url),
          location: {
            city,
            country: 'Ukraine',
          },
        };

        events.push(event);
      } catch (error) {
        logger.debug(`[${this.name}] Error parsing event card:`, error);
      }
    });

    return events;
  }

  private extractCityFromUrl(url: string): string {
    if (url.includes('kyiv')) return 'Kyiv';
    if (url.includes('lviv')) return 'Lviv';
    if (url.includes('odesa')) return 'Odesa';
    return 'Unknown';
  }

  private parseEventbriteDate(dateText: string): Date | null {
    if (!dateText) return null;

    try {
      const parsed = new Date(dateText);
      if (!isNaN(parsed.getTime())) {
        return parsed;
      }
    } catch {
      // Continue with manual parsing
    }

    return new Date();
  }

  private extractEventId(url: string): string {
    const match = url.match(/(\d+)(?:\?|$)/);
    return match ? match[1] : url;
  }
}

export default EventbriteScraper;
