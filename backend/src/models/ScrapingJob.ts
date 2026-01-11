import mongoose, { Document, Schema } from 'mongoose';

export interface IScrapingJob extends Document {
  source: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt?: Date;
  completedAt?: Date;
  eventsFound: number;
  eventsCreated: number;
  eventsUpdated: number;
  errorMessages: string[];
  duration?: number;
  createdAt: Date;
  updatedAt: Date;
}

const ScrapingJobSchema = new Schema<IScrapingJob>(
  {
    source: {
      type: String,
      required: true,
      enum: [
        'eventbrite',
        'bandsintown',
        'songkick',
        'kontramarka',
        'concertua',
        'karabas',
        'ottry',
        'all',
      ],
      index: true,
    },
    status: {
      type: String,
      enum: ['pending', 'running', 'completed', 'failed'],
      default: 'pending',
      index: true,
    },
    startedAt: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
    eventsFound: {
      type: Number,
      default: 0,
    },
    eventsCreated: {
      type: Number,
      default: 0,
    },
    eventsUpdated: {
      type: Number,
      default: 0,
    },
    errorMessages: [String],
    duration: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

ScrapingJobSchema.index({ createdAt: -1 });

export const ScrapingJob = mongoose.model<IScrapingJob>('ScrapingJob', ScrapingJobSchema);
export default ScrapingJob;
