import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Event } from '../types';
import { colors, spacing, borderRadius, fontSize } from '../constants/colors';

interface EventCardProps {
  event: Event;
  onPress?: () => void;
  showMatch?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onPress, showMatch = false }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {event.imageUrl ? (
          <Image source={{ uri: event.imageUrl }} style={styles.image} />
        ) : (
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            style={styles.imagePlaceholder}
          >
            <Text style={styles.placeholderText}>🎵</Text>
          </LinearGradient>
        )}
        {showMatch && event.matchPercentage && (
          <View style={styles.matchBadge}>
            <Text style={styles.matchText}>{event.matchPercentage}% Match</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.artistName} numberOfLines={1}>
          {event.artist}
        </Text>
        <Text style={styles.eventName} numberOfLines={1}>
          {event.name}
        </Text>
        <View style={styles.detailsRow}>
          <Text style={styles.date}>{event.date}</Text>
          <Text style={styles.separator}>•</Text>
          <Text style={styles.venue} numberOfLines={1}>
            {event.venue.name}
          </Text>
        </View>
        {event.ticketPrice && (
          <Text style={styles.price}>From ${event.ticketPrice}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 48,
  },
  matchBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  matchText: {
    color: colors.white,
    fontSize: fontSize.sm,
    fontWeight: '700',
  },
  content: {
    padding: spacing.md,
  },
  artistName: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  eventName: {
    fontSize: fontSize.md,
    color: colors.textLight,
    marginBottom: spacing.sm,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: fontSize.sm,
    color: colors.textLight,
  },
  separator: {
    marginHorizontal: spacing.xs,
    color: colors.textLight,
  },
  venue: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    flex: 1,
  },
  price: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.primary,
    marginTop: spacing.xs,
  },
});
