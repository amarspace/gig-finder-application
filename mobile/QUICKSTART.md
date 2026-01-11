# GigFinder Mobile - Quick Start Guide

## Setup Instructions

### 1. Install Dependencies

```bash
cd mobile
npm install
```

### 2. Configure Backend Connection

The app is configured to connect to `http://localhost:3000/api` by default.

To change this:
1. Open `src/services/api.ts`
2. Update the `API_BASE_URL` constant to your backend URL

### 3. Start the App

```bash
# Start Expo development server
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- `w` for web browser

## App Structure

### Screens Implemented

1. **Feed Screen** (Main Tab - Music Icon 🎵)
   - User profile with YouTube Music sync status
   - Top Match concerts with percentage scores
   - Upcoming Gigs horizontal scroll
   - Local Vibe venues with city filters

2. **Camera Screen** (Center Tab - Camera Icon 📷)
   - Live camera view for scanning posters
   - Permission handling
   - Photo gallery picker
   - Event detection from images

3. **Profile Screen** (Right Tab - Profile Icon 👤)
   - Google sign-in button
   - Email sign-in button
   - Benefits list

### Components

- **EventCard**: Displays concert/event information with match percentage
- **VenueCard**: Shows venue details in horizontal scroll
- **CityFilter**: City selection buttons (Kyiv, Lviv, Berlin, etc.)

### Features

✅ Bottom tab navigation with 3 tabs
✅ Orange/coral color scheme (#FF7A3D)
✅ Camera integration with permissions
✅ API service layer ready for backend
✅ Mock data for testing without backend
✅ TypeScript types for type safety
✅ Responsive layouts
✅ Pull-to-refresh on feed

## Color Scheme

- **Primary Orange**: #FF7A3D
- **Secondary Orange**: #FF9F6E
- **Purple**: #9C6FDE
- **Background**: #F5F5F5

## Next Steps

1. **Backend Integration**: Ensure your backend is running on port 3000
2. **Camera Testing**: Test on physical device for better camera performance
3. **Google Auth**: Implement Google Sign-In SDK for production
4. **Images**: Add actual event/venue images via API
5. **Navigation**: Add event detail and venue detail screens

## Testing the App

### Without Backend
The app includes mock data and will work without a backend connection. You'll see:
- Sample events (Arctic Monkeys, Daft Punk Tribute)
- Mock venues (Palace of Sports, Caribbean Club)
- Dummy user profile

### With Backend
Once your backend is running:
1. Update API_BASE_URL if needed
2. Restart the app
3. The app will fetch real data from your backend

## Common Issues

**Camera not working?**
- iOS: Check Info.plist has camera permissions
- Android: Check AndroidManifest.xml has camera permissions
- Try on physical device instead of simulator

**API not connecting?**
- Check backend is running: `cd backend && npm start`
- Verify API_BASE_URL in src/services/api.ts
- For iOS simulator, use http://localhost:3000
- For Android emulator, use http://10.0.2.2:3000

**Dependencies error?**
```bash
rm -rf node_modules
npm install
```

## Production Build

```bash
# For iOS
expo build:ios

# For Android
expo build:android
```

Follow the Expo prompts to configure bundle identifiers and certificates.
