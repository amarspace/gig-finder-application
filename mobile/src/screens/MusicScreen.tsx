import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, fontSize } from '../constants/colors';

export const MusicScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>GIGFINDER</Text>
          <Text style={styles.tagline}>YOUR PERSONAL GIG</Text>
        </View>

        {/* Animated Music Icon */}
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            style={styles.mainCircle}
          >
            <Text style={styles.mainIcon}>🎵</Text>
          </LinearGradient>
          <View style={[styles.floatingCircle, styles.purpleCircle]}>
            <Text style={styles.floatingIcon}>🎶</Text>
          </View>
          <View style={[styles.floatingCircle, styles.orangeCircle]}>
            <Text style={styles.floatingIcon}>📻</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {/* Import Playlist Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.purpleButton]}
            activeOpacity={0.8}
          >
            <View style={styles.iconCircle}>
              <Text style={styles.buttonIcon}>🎵</Text>
            </View>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonTitle}>Import Playlist</Text>
              <Text style={styles.buttonSubtitle}>Paste a link to analyze music</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* Photo Scan Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.orangeButton]}
            activeOpacity={0.8}
          >
            <View style={[styles.iconCircle, styles.orangeIconCircle]}>
              <Text style={styles.buttonIcon}>📷</Text>
            </View>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonTitle}>Photo Scan</Text>
              <Text style={styles.buttonSubtitle}>Scan any poster or screenshot</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  logo: {
    fontSize: fontSize.xxxl,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    letterSpacing: 2,
    marginTop: spacing.xs,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
    position: 'relative',
    marginVertical: spacing.xl,
  },
  mainCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  mainIcon: {
    fontSize: 48,
  },
  floatingCircle: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  purpleCircle: {
    backgroundColor: colors.purpleLight,
    top: 80,
    left: 100,
  },
  orangeCircle: {
    backgroundColor: colors.orangeLight,
    bottom: 80,
    right: 80,
  },
  floatingIcon: {
    fontSize: 28,
  },
  actionsContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    backgroundColor: colors.white,
  },
  purpleButton: {
    borderColor: colors.purple,
  },
  orangeButton: {
    borderColor: colors.primary,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.purpleLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orangeIconCircle: {
    backgroundColor: colors.orangeLight,
  },
  buttonIcon: {
    fontSize: 24,
  },
  buttonContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  buttonTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  buttonSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textLight,
  },
  arrow: {
    fontSize: fontSize.xxxl,
    color: colors.textLight,
    fontWeight: '300',
  },
});
