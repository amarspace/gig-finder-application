import { Request, Response, NextFunction } from 'express';
import { eventService, EventFilters, PaginationOptions } from '../services/EventService';

export const getEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filters: EventFilters = {
      city: req.query.city as string,
      source: req.query.source as string,
      genre: req.query.genre as string,
      status: req.query.status as string,
      search: req.query.search as string,
    };

    if (req.query.startDate) {
      filters.startDate = new Date(req.query.startDate as string);
    }
    if (req.query.endDate) {
      filters.endDate = new Date(req.query.endDate as string);
    }

    const pagination: PaginationOptions = {
      page: parseInt(req.query.page as string) || 1,
      limit: Math.min(parseInt(req.query.limit as string) || 20, 100),
      sortBy: (req.query.sortBy as string) || 'date',
      sortOrder: (req.query.sortOrder as 'asc' | 'desc') || 'asc',
    };

    const result = await eventService.getEvents(filters, pagination);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const event = await eventService.getEventById(req.params.id);
    if (!event) {
      res.status(404).json({ error: 'Event not found' });
      return;
    }
    res.json(event);
  } catch (error) {
    next(error);
  }
};

export const getUpcomingEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const city = req.query.city as string;
    const limit = parseInt(req.query.limit as string) || 10;
    const events = await eventService.getUpcomingEvents(city, limit);
    res.json(events);
  } catch (error) {
    next(error);
  }
};

export const getEventStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await eventService.getStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

export const deleteOldEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const beforeDate = req.query.before
      ? new Date(req.query.before as string)
      : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const deletedCount = await eventService.deleteOldEvents(beforeDate);
    res.json({ deleted: deletedCount });
  } catch (error) {
    next(error);
  }
};
