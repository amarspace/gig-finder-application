import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { EventCard } from '../components/EventCard';
import { VenueCard } from '../components/VenueCard';
import { CityFilter } from '../components/CityFilter';
import { eventsAPI, venuesAPI } from '../services/api';
import { Event, Venue } from '../types';
import { colors, spacing, fontSize } from '../constants/colors';

export const FeedScreen: React.FC = () => {
  const [topMatches, setTopMatches] = useState<Event[]>([]);
  const [upcomingGigs, setUpcomingGigs] = useState<Event[]>([]);
  const [localVenues, setLocalVenues] = useState<Venue[]>([]);
  const [selectedCity, setSelectedCity] = useState('Kyiv');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const cities = ['Kyiv', 'Lviv', 'Berlin', 'Warsaw', 'Prague'];

  useEffect(() => {
    loadData();
  }, [selectedCity]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [matches, gigs, venues] = await Promise.all([
        eventsAPI.getRecommendedEvents(),
        eventsAPI.getUpcomingEvents(selectedCity),
        venuesAPI.getLocalVenues(selectedCity),
      ]);
      setTopMatches(matches);
      setUpcomingGigs(gigs);
      setLocalVenues(venues);
    } catch (error) {
      console.error('Error loading feed data:', error);
      // Using mock data for demo
      setTopMatches(mockTopMatches);
      setUpcomingGigs(mockUpcomingGigs);
      setLocalVenues(mockLocalVenues);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>GIGFINDER</Text>
          <Text style={styles.tagline}>YOUR PERSONAL GIG</Text>
        </View>

        {/* User Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>Music Lover</Text>
            <View style={styles.syncBadge}>
              <Text style={styles.syncIcon}>🎵</Text>
              <Text style={styles.syncText}>YouTube Music Synced</Text>
            </View>
          </View>
        </View>

        {/* Top Match Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Match for You</Text>
          {topMatches.slice(0, 2).map((event) => (
            <EventCard key={event.id} event={event} showMatch />
          ))}
        </View>

        {/* Upcoming Gigs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Gigs</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {upcomingGigs.map((event) => (
              <View key={event.id} style={styles.compactCard}>
                <EventCard event={event} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Local Vibe Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Local Vibe</Text>
          <CityFilter
            cities={cities}
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {localVenues.map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Mock data for demo
const mockTopMatches: Event[] = [
  {
    id: '1',
    name: 'Summer Night Concert',
    artist: 'Arctic Monkeys',
    date: 'Jan 25, 2026',
    time: '20:00',
    venue: {
      id: 'v1',
      name: 'Palace of Sports',
      address: '1 Sports Square',
      city: 'Kyiv',
    },
    matchPercentage: 95,
    genre: ['Indie Rock', 'Alternative'],
    ticketPrice: 45,
  },
  {
    id: '2',
    name: 'Electronic Dreams',
    artist: 'Daft Punk Tribute',
    date: 'Jan 28, 2026',
    time: '21:00',
    venue: {
      id: 'v2',
      name: 'Caribbean Club',
      address: '15 Freedom Ave',
      city: 'Kyiv',
    },
    matchPercentage: 88,
    genre: ['Electronic', 'House'],
    ticketPrice: 35,
  },
];

const mockUpcomingGigs: Event[] = [
  ...mockTopMatches,
  {
    id: '3',
    name: 'Jazz Night',
    artist: 'Kyiv Jazz Quartet',
    date: 'Feb 1, 2026',
    time: '19:00',
    venue: {
      id: 'v3',
      name: 'Docker Pub',
      address: '25 Naberezhna St',
      city: 'Kyiv',
    },
    genre: ['Jazz'],
    ticketPrice: 25,
  },
];

const mockLocalVenues: Venue[] = [
  {
    id: 'v1',
    name: 'Palace of Sports',
    address: '1 Sports Square',
    city: 'Kyiv',
    upcomingEvents: 12,
  },
  {
    id: 'v2',
    name: 'Caribbean Club',
    address: '15 Freedom Ave',
    city: 'Kyiv',
    upcomingEvents: 8,
  },
  {
    id: 'v3',
    name: 'Docker Pub',
    address: '25 Naberezhna St',
    city: 'Kyiv',
    upcomingEvents: 15,
  },
  {
    id: 'v4',
    name: 'Closer',
    address: '31 Nyzhnoiurkivska St',
    city: 'Kyiv',
    upcomingEvents: 20,
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  logo: {
    fontSize: fontSize.xl,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    letterSpacing: 2,
    marginTop: spacing.xs,
  },
  profileSection: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  profileInfo: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: 12,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  userName: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  syncBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.purpleLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  syncIcon: {
    fontSize: fontSize.sm,
    marginRight: spacing.xs,
  },
  syncText: {
    fontSize: fontSize.sm,
    color: colors.purple,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  horizontalScroll: {
    paddingHorizontal: spacing.md,
  },
  compactCard: {
    width: 300,
    marginRight: spacing.md,
  },
});
