import { BaseScraper, ScrapedEvent } from '../base/BaseScraper';
import { logger } from '../../utils/logger';
import { cleanText, parsePrice, parseDate } from '../../utils/helpers';

export class KarabasScraper extends BaseScraper {
  constructor() {
    super('karabas', 'https://karabas.com');
  }

  async scrape(): Promise<ScrapedEvent[]> {
    const events: ScrapedEvent[] = [];

    try {
      const paths = [
        '/ua/concert',
        '/ua/festival',
        '/ua/rock',
        '/ua/pop',
        '/ua/jazz',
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
    const $ = await this.fetchHtml(`${this.baseUrl}${path}`);

    const eventCards = $('.event-card, .event-item, .poster-item, .show-card');
    logger.debug(`[${this.name}] Found ${eventCards.length} events on ${path}`);

    eventCards.each((_, element) => {
      try {
        const $card = $(element);

        const title = cleanText($card.find('.event-title, .show-title, h2, h3').first().text());
        const eventLink = $card.find('a').first().attr('href') || '';
        const imageUrl = $card.find('img').first().attr('src') || $card.find('img').first().attr('data-src');
        const dateText = cleanText($card.find('.event-date, .date, .show-date').text());
        const venueText = cleanText($card.find('.event-venue, .venue, .show-venue, .place').text());
        const priceText = cleanText($card.find('.event-price, .price, .show-price').text());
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
            city: this.extractCity(cityText, venueText),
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

  private extractCity(cityText: string, venueText: string): string {
    const cities = ['Київ', 'Kyiv', 'Львів', 'Lviv', 'Одеса', 'Odesa', 'Харків', 'Kharkiv', 'Дніпро', 'Dnipro'];
    const combined = `${cityText} ${venueText}`.toLowerCase();

    for (const city of cities) {
      if (combined.includes(city.toLowerCase())) {
        if (city.includes('Київ') || city === 'Kyiv') return 'Kyiv';
        if (city.includes('Львів') || city === 'Lviv') return 'Lviv';
        if (city.includes('Одеса') || city === 'Odesa') return 'Odesa';
        if (city.includes('Харків') || city === 'Kharkiv') return 'Kharkiv';
        if (city.includes('Дніпро') || city === 'Dnipro') return 'Dnipro';
      }
    }

    return cityText || 'Kyiv';
  }

  private extractEventId(url: string): string {
    const match = url.match(/\/(\d+)(?:\/|$|\?)/);
    return match ? match[1] : url.split('/').filter(Boolean).pop() || url;
  }
}

export default KarabasScraper;
