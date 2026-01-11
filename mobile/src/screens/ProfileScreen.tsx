import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { authAPI } from '../services/api';
import { colors, spacing, borderRadius, fontSize } from '../constants/colors';

export const ProfileScreen: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      // In a real app, you would use Google Sign-In SDK
      Alert.alert('Google Login', 'Google authentication would be handled here');
      // const result = await authAPI.googleLogin(token);
      // setIsLoggedIn(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to login with Google');
    }
  };

  const handleEmailLogin = () => {
    Alert.alert('Email Login', 'Email authentication screen would open here');
  };

  if (isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.header}>
            <Text style={styles.logo}>GIGFINDER</Text>
            <Text style={styles.tagline}>YOUR PERSONAL GIG</Text>
          </View>
          <View style={styles.profileContainer}>
            <Text style={styles.welcomeText}>Welcome back!</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>GIGFINDER</Text>
          <Text style={styles.tagline}>YOUR PERSONAL GIG</Text>
        </View>

        {/* Login Buttons */}
        <View style={styles.loginContainer}>
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.emailButton}
            onPress={handleEmailLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.emailButtonText}>Sign in with Email</Text>
          </TouchableOpacity>
        </View>

        {/* Why Log In Section */}
        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>Why Log In?</Text>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Save favorite artists and venues</Text>
          </View>

          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Get personalized recommendations</Text>
          </View>

          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Sync your YouTube Music playlists</Text>
          </View>

          <View style={styles.benefitItem}>
            <Text style={styles.benefitBullet}>•</Text>
            <Text style={styles.benefitText}>Discover local venues matching your vibe</Text>
          </View>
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
  loginContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
  googleButton: {
    backgroundColor: colors.text,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    gap: spacing.sm,
  },
  googleIcon: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    backgroundColor: colors.white,
    color: colors.text,
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    lineHeight: 28,
  },
  googleButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.white,
  },
  emailButton: {
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  emailButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.text,
  },
  benefitsContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  benefitsTitle: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  benefitBullet: {
    fontSize: fontSize.lg,
    color: colors.primary,
    marginRight: spacing.sm,
    fontWeight: '700',
  },
  benefitText: {
    fontSize: fontSize.md,
    color: colors.text,
    flex: 1,
    lineHeight: 24,
  },
  profileContainer: {
    padding: spacing.xl,
  },
  welcomeText: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.text,
  },
});
