import express from 'express';
import cors from 'cors';
import { config } from './config';
import { connectDatabase } from './config/database';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { startScheduler } from './jobs/scrapingScheduler';
import { logger } from './utils/logger';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  logger.debug(`${req.method} ${req.path}`);
  next();
});

app.use('/api', routes);

app.get('/', (req, res) => {
  res.json({
    name: 'GigFinder API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      events: '/api/events',
      upcoming: '/api/events/upcoming',
      stats: '/api/events/stats',
      scraping: '/api/scraping',
      sources: '/api/scraping/sources',
      runScraping: 'POST /api/scraping/run',
      runSource: 'POST /api/scraping/run/:source',
      jobs: '/api/scraping/jobs',
    },
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

const start = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`);
      logger.info(`Environment: ${config.nodeEnv}`);
    });

    if (config.nodeEnv === 'production') {
      startScheduler();
    }
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();

export default app;
