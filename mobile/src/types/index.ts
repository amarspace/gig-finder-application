export interface Event {
  id: string;
  name: string;
  artist: string;
  date: string;
  time: string;
  venue: Venue;
  imageUrl?: string;
  matchPercentage?: number;
  genre: string[];
  ticketPrice?: number;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  imageUrl?: string;
  capacity?: number;
  upcomingEvents?: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  profileImage?: string;
  musicService?: 'youtube' | 'spotify' | 'apple';
  favoriteArtists?: string[];
  favoriteVenues?: string[];
}

export interface MusicPlaylist {
  id: string;
  name: string;
  url: string;
  tracks: Track[];
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  genre?: string[];
}

export type RootStackParamList = {
  MainTabs: undefined;
  EventDetail: { eventId: string };
  VenueDetail: { venueId: string };
};

export type MainTabParamList = {
  Music: undefined;
  Camera: undefined;
  Profile: undefined;
};
