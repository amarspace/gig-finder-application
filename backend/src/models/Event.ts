import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  artist?: string;
  venue: string;
  date: Date;
  endDate?: Date;
  price?: {
    min?: number;
    max?: number;
    currency: string;
  };
  source: string;
  sourceId?: string;
  url: string;
  imageUrl?: string;
  description?: string;
  location: {
    city: string;
    country: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  genre?: string[];
  status: 'active' | 'cancelled' | 'postponed' | 'sold_out';
  scrapedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
      index: true,
    },
    artist: {
      type: String,
      index: true,
    },
    venue: {
      type: String,
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    endDate: {
      type: Date,
    },
    price: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'UAH',
      },
    },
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
      ],
      index: true,
    },
    sourceId: {
      type: String,
    },
    url: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
    },
    description: {
      type: String,
    },
    location: {
      city: {
        type: String,
        required: true,
        index: true,
      },
      country: {
        type: String,
        required: true,
      },
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    genre: [String],
    status: {
      type: String,
      enum: ['active', 'cancelled', 'postponed', 'sold_out'],
      default: 'active',
    },
    scrapedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

EventSchema.index({ source: 1, sourceId: 1 }, { unique: true, sparse: true });
EventSchema.index({ date: 1, 'location.city': 1 });
EventSchema.index({ title: 'text', artist: 'text', venue: 'text' });

export const Event = mongoose.model<IEvent>('Event', EventSchema);
export default Event;
