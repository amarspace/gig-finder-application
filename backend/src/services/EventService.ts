import Event, { IEvent } from '../models/Event';
import { ScrapedEvent } from '../scrapers/base/BaseScraper';
import { logger } from '../utils/logger';

export interface EventFilters {
  city?: string;
  source?: string;
  startDate?: Date;
  endDate?: Date;
  genre?: string;
  search?: string;
  status?: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class EventService {
  async createOrUpdate(
    scrapedEvent: ScrapedEvent,
    source: string
  ): Promise<{ created: boolean; event: IEvent }> {
    const query: Record<string, unknown> = { source };

    if (scrapedEvent.sourceId) {
      query.sourceId = scrapedEvent.sourceId;
    } else {
      query.url = scrapedEvent.url;
    }

    const existingEvent = await Event.findOne(query);

    if (existingEvent) {
      Object.assign(existingEvent, {
        ...scrapedEvent,
        source,
        scrapedAt: new Date(),
      });
      await existingEvent.save();
      return { created: false, event: existingEvent };
    }

    const newEvent = new Event({
      ...scrapedEvent,
      source,
      scrapedAt: new Date(),
    });
    await newEvent.save();
    return { created: true, event: newEvent };
  }

  async getEvents(
    filters: EventFilters,
    pagination: PaginationOptions
  ): Promise<PaginatedResult<IEvent>> {
    const query: Record<string, unknown> = {};

    if (filters.city) {
      query['location.city'] = new RegExp(filters.city, 'i');
    }

    if (filters.source) {
      query.source = filters.source;
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) {
        (query.date as Record<string, Date>).$gte = filters.startDate;
      }
      if (filters.endDate) {
        (query.date as Record<string, Date>).$lte = filters.endDate;
      }
    }

    if (filters.genre) {
      query.genre = filters.genre;
    }

    if (filters.search) {
      query.$text = { $search: filters.search };
    }

    const { page, limit, sortBy = 'date', sortOrder = 'asc' } = pagination;
    const skip = (page - 1) * limit;
    const sort: Record<string, 1 | -1> = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const [data, total] = await Promise.all([
      Event.find(query).sort(sort).skip(skip).limit(limit).exec(),
      Event.countDocuments(query).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getEventById(id: string): Promise<IEvent | null> {
    return Event.findById(id).exec();
  }

  async getUpcomingEvents(city?: string, limit = 10): Promise<IEvent[]> {
    const query: Record<string, unknown> = {
      date: { $gte: new Date() },
      status: 'active',
    };

    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }

    return Event.find(query).sort({ date: 1 }).limit(limit).exec();
  }

  async getEventsBySource(source: string): Promise<IEvent[]> {
    return Event.find({ source }).sort({ date: 1 }).exec();
  }

  async deleteOldEvents(beforeDate: Date): Promise<number> {
    const result = await Event.deleteMany({ date: { $lt: beforeDate } });
    logger.info(`Deleted ${result.deletedCount} old events`);
    return result.deletedCount;
  }

  async getStats(): Promise<{
    total: number;
    bySource: Record<string, number>;
    byCity: Record<string, number>;
    upcoming: number;
  }> {
    const [total, upcoming, sourceStats, cityStats] = await Promise.all([
      Event.countDocuments(),
      Event.countDocuments({ date: { $gte: new Date() }, status: 'active' }),
      Event.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]),
      Event.aggregate([{ $group: { _id: '$location.city', count: { $sum: 1 } } }]),
    ]);

    const bySource: Record<string, number> = {};
    sourceStats.forEach((s) => {
      bySource[s._id] = s.count;
    });

    const byCity: Record<string, number> = {};
    cityStats.forEach((c) => {
      if (c._id) byCity[c._id] = c.count;
    });

    return { total, bySource, byCity, upcoming };
  }
}

export const eventService = new EventService();
export default eventService;
