import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice, parseDate } from '../../utils/helpers';

export class KontramarkaScraper extends BaseScraper {
  constructor() {
    super('kontramarka', 'https://kontramarka.ua');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const categories = [
        '/uk/category/concerts',
        '/uk/category/festivals',
      ];

      for (const category of categories) {
        try {
          const categoryEvents = await this.scrapeCategoryPage(category);
          events.push(...categoryEvents);
          await this.delay();
        } catch (error) {
          logger.error(`[${this.name}] Error scraping ${category}:`, error);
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

  private async scrapeCategoryPage(category: string): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];
    const $ = await this.fetchHtml(`${this.baseUrl}${category}`);

    const eventCards = $('.event-card, .poster-item, .event-item');
    logger.debug(`[${this.name}] Found ${eventCards.length} event cards`);

    eventCards.each((_, element) => {
      try {
        const $card = $(element);

        const title = cleanText($card.find('.event-title, .poster-title, h3').first().text());
        const eventLink = $card.find('a').first().attr('href') || '';
        const imageUrl = $card.find('img').first().attr('src') || $card.find('img').first().attr('data-src');
        const dateText = cleanText($card.find('.event-date, .date').text());
        const venueText = cleanText($card.find('.event-venue, .venue, .place').text());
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
    const match = url.match(/\/(\d+)(?:\/|$|\?)/);
    return match ? match[1] : url.split('/').pop() || url;
  }
}

export default KontramarkaScraper;
