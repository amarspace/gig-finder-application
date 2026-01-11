import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Venue } from '../types';
import { colors, spacing, borderRadius, fontSize } from '../constants/colors';

interface VenueCardProps {
  venue: Venue;
  onPress?: () => void;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {venue.imageUrl ? (
          <Image source={{ uri: venue.imageUrl }} style={styles.image} />
        ) : (
          <LinearGradient
            colors={[colors.purpleLight, colors.purple]}
            style={styles.imagePlaceholder}
          >
            <Text style={styles.placeholderText}>🎪</Text>
          </LinearGradient>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.venueName} numberOfLines={1}>
          {venue.name}
        </Text>
        <Text style={styles.city} numberOfLines={1}>
          {venue.city}
        </Text>
        {venue.upcomingEvents !== undefined && (
          <Text style={styles.events}>
            {venue.upcomingEvents} upcoming event{venue.upcomingEvents !== 1 ? 's' : ''}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 180,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    marginRight: spacing.md,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 36,
  },
  content: {
    padding: spacing.md,
  },
  venueName: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  city: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  events: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '600',
  },
});
