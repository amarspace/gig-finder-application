# GigFinder Mobile App

A React Native mobile application for discovering local concerts and events based on your music preferences.

## Features

- **Import Playlist**: Paste a link to analyze your music taste and get personalized concert recommendations
- **Photo Scan**: Scan event posters using your camera to get event details
- **Top Matches**: See concerts that match your music preferences with percentage scores
- **Upcoming Gigs**: Browse upcoming events in your area
- **Local Venues**: Discover venues in different cities (Kyiv, Lviv, Berlin, etc.)
- **YouTube Music Sync**: Connect your YouTube Music account for better recommendations

## Tech Stack

- React Native with Expo
- TypeScript
- React Navigation (Bottom Tabs)
- Expo Camera for photo scanning
- Axios for API calls
- AsyncStorage for local data
- Expo Linear Gradient for UI effects

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (for Mac) or Android Emulator

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on specific platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Project Structure

```
mobile/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── EventCard.tsx
│   │   ├── VenueCard.tsx
│   │   └── CityFilter.tsx
│   ├── screens/          # App screens
│   │   ├── MusicScreen.tsx
│   │   ├── CameraScreen.tsx
│   │   ├── FeedScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/       # Navigation configuration
│   │   └── TabNavigator.tsx
│   ├── services/         # API services
│   │   └── api.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   └── constants/       # App constants (colors, spacing)
│       └── colors.ts
├── App.tsx              # Root component
├── app.json             # Expo configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## Screens

### 1. Music/Feed Screen
- Main feed showing personalized concert recommendations
- User profile with music service sync status
- Top matches with percentage scores
- Upcoming gigs carousel
- Local venues by city

### 2. Camera Screen
- Live camera view for scanning event posters
- Photo gallery picker
- Permission handling
- Automatic event detection from posters

### 3. Profile Screen
- Google sign-in
- Email sign-in
- Benefits list explaining app features
- User profile (when logged in)

## API Integration

The app connects to the backend API running at `http://localhost:3000/api`. Update the `API_BASE_URL` in `src/services/api.ts` to point to your backend server.

### Available API endpoints:
- `POST /auth/login` - Email login
- `POST /auth/google` - Google OAuth login
- `GET /events/recommended` - Get recommended events
- `GET /events/upcoming` - Get upcoming events
- `GET /venues` - Get local venues
- `POST /music/analyze` - Analyze playlist
- `POST /music/analyze-poster` - Analyze event poster

## Styling

The app uses a custom color scheme defined in `src/constants/colors.ts`:
- Primary: `#FF7A3D` (Orange/Coral)
- Secondary: `#FF9F6E`
- Purple: `#9C6FDE`
- Background: `#F5F5F5`

## Camera Permissions

The app requires camera permissions for poster scanning. Permissions are requested at runtime and can be granted through the device settings.

## Development

To modify the API base URL for production:
1. Update `API_BASE_URL` in `src/services/api.ts`
2. For environment-specific configs, consider using `expo-constants` and `app.config.js`

## Building for Production

```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android
```

## Troubleshooting

- **Camera not working**: Check app permissions in device settings
- **API errors**: Ensure backend server is running
- **Build errors**: Clear cache with `expo start -c`

## License

MIT
