import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice, parseDate } from '../../utils/helpers';

export class OttryScraper extends BaseScraper {
  constructor() {
    super('ottry', 'https://ottry.com');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const paths = [
        '/uk/events/concerts',
        '/uk/events/festivals',
        '/uk/events/parties',
      ];

      for (const path of paths) {
        try {
          const pageEvents = await this.scrapeCategoryPage(path);
          events.push(...pageEvents);
          await this.delay();
        } catch (error) {
          logger.error(`[${this.name}] Error scraping ${path}:`, error);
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

  private async scrapeCategoryPage(path: string): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];
    const $ = await this.fetchWithPuppeteer(`${this.baseUrl}${path}`);

    const eventCards = $('.event-card, .event-item, [class*="EventCard"]');
    logger.debug(`[${this.name}] Found ${eventCards.length} events on ${path}`);

    eventCards.each((_, element) => {
      try {
        const $card = $(element);

        const title = cleanText($card.find('.event-title, .title, h2, h3').first().text());
        const eventLink = $card.find('a').first().attr('href') || '';
        const imageUrl = $card.find('img').first().attr('src');
        const dateText = cleanText($card.find('.event-date, .date, time').text() || $card.find('[class*="date"]').text());
        const venueText = cleanText($card.find('.event-venue, .venue, .location').text());
        const priceText = cleanText($card.find('.event-price, .price').text());
        const cityText = cleanText($card.find('.event-city, .city').text());

        if (!title || !eventLink) return;

        const date = parseDate(dateText);
        if (!date) return;

        const event: ScrapedEvent = {
          title,
          venue: venueText || 'TBA',
          date,
          url: eventLink.startsWith('http') ? eventLink : `${this.baseUrl}${eventLink}`,
          imageUrl: imageUrl ? (imageUrl.startsWith('http') ? imageUrl : `${this.baseUrl}${imageUrl}`) : undefined,
          price: parsePrice(priceText),
          sourceId: this.extractEventId(eventLink),
          location: {
            city: cityText || 'Kyiv',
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

  private extractEventId(url: string): string {
    const match = url.match(/\/events?\/([a-zA-Z0-9-]+)/);
    return match ? match[1] : url.split('/').filter(Boolean).pop() || url;
  }
}

export default OttryScraper;
