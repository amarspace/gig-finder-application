import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Event, Venue, User, MusicPlaylist } from '../types';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      await AsyncStorage.setItem('authToken', response.data.token);
    }
    return response.data;
  },

  googleLogin: async (token: string) => {
    const response = await api.post('/auth/google', { token });
    if (response.data.token) {
      await AsyncStorage.setItem('authToken', response.data.token);
    }
    return response.data;
  },

  logout: async () => {
    await AsyncStorage.removeItem('authToken');
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

export const eventsAPI = {
  getRecommendedEvents: async (): Promise<Event[]> => {
    const response = await api.get('/events/recommended');
    return response.data;
  },

  getUpcomingEvents: async (city?: string): Promise<Event[]> => {
    const response = await api.get('/events/upcoming', {
      params: { city },
    });
    return response.data;
  },

  getEventById: async (id: string): Promise<Event> => {
    const response = await api.get(`/events/${id}`);
    return response.data;
  },

  searchEvents: async (query: string): Promise<Event[]> => {
    const response = await api.get('/events/search', {
      params: { q: query },
    });
    return response.data;
  },
};

export const venuesAPI = {
  getLocalVenues: async (city: string): Promise<Venue[]> => {
    const response = await api.get('/venues', {
      params: { city },
    });
    return response.data;
  },

  getVenueById: async (id: string): Promise<Venue> => {
    const response = await api.get(`/venues/${id}`);
    return response.data;
  },
};

export const musicAPI = {
  analyzePlaylist: async (playlistUrl: string): Promise<{ genres: string[]; artists: string[] }> => {
    const response = await api.post('/music/analyze', { playlistUrl });
    return response.data;
  },

  syncYouTubeMusic: async (accessToken: string): Promise<MusicPlaylist[]> => {
    const response = await api.post('/music/sync/youtube', { accessToken });
    return response.data;
  },

  analyzePoster: async (imageUri: string): Promise<Event> => {
    const formData = new FormData();
    formData.append('image', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'poster.jpg',
    } as any);

    const response = await api.post('/music/analyze-poster', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export default api;
