import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors, spacing, borderRadius, fontSize } from '../constants/colors';

interface CityFilterProps {
  cities: string[];
  selectedCity: string;
  onSelectCity: (city: string) => void;
}

export const CityFilter: React.FC<CityFilterProps> = ({ cities, selectedCity, onSelectCity }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {cities.map((city) => (
        <TouchableOpacity
          key={city}
          style={[
            styles.cityButton,
            selectedCity === city && styles.cityButtonActive,
          ]}
          onPress={() => onSelectCity(city)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.cityText,
              selectedCity === city && styles.cityTextActive,
            ]}
          >
            {city}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  cityButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cityButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  cityText: {
    fontSize: fontSize.md,
    color: colors.textLight,
    fontWeight: '600',
  },
  cityTextActive: {
    color: colors.white,
  },
});
