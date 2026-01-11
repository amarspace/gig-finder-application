import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/gigfinder',
  },

  scraping: {
    intervalHours: parseInt(process.env.SCRAPE_INTERVAL_HOURS || '6', 10),
    requestDelayMs: parseInt(process.env.REQUEST_DELAY_MS || '1000', 10),
    maxRetries: parseInt(process.env.MAX_RETRIES || '3', 10),
  },

  puppeteer: {
    headless: process.env.PUPPETEER_HEADLESS !== 'false',
  },
};

export default config;
