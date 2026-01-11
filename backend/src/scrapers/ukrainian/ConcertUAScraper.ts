import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice, parseDate } from '../../utils/helpers';

export class ConcertUAScraper extends BaseScraper {
  constructor() {
    super('concertua', 'https://concert.ua');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const cities = [
        { name: 'Kyiv', path: '/uk/kyiv/concerts' },
        { name: 'Lviv', path: '/uk/lviv/concerts' },
        { name: 'Odesa', path: '/uk/odesa/concerts' },
        { name: 'Kharkiv', path: '/uk/kharkiv/concerts' },
        { name: 'Dnipro', path: '/uk/dnipro/concerts' },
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
    const $ = await this.fetchHtml(`${this.baseUrl}${city.path}`);

    const eventCards = $('.event-card, .poster-card, .event-item, .concert-item');
    logger.debug(`[${this.name}] Found ${eventCards.length} events in ${city.name}`);

    eventCards.each((_, element) => {
      try {
        const $card = $(element);

        const title = cleanText($card.find('.event-title, .title, h2, h3').first().text());
        const eventLink = $card.find('a').first().attr('href') || '';
        const imageUrl = $card.find('img').first().attr('src') || $card.find('img').first().attr('data-lazy');
        const dateText = cleanText($card.find('.event-date, .date, time').text());
        const venueText = cleanText($card.find('.event-venue, .venue, .location').text());
        const priceText = cleanText($card.find('.event-price, .price').text());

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
            city: city.name,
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
    const match = url.match(/\/event\/(\d+)/);
    return match ? match[1] : url.split('/').pop() || url;
  }
}

export default ConcertUAScraper;
