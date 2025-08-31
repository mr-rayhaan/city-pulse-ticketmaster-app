# City Pulse - Local Events Explorer

A React Native app for discovering local events with RTL support and multi-language functionality.

## 🚀 Features

### Core Features

- **Event Search**: Search events by keyword and city using Ticketmaster Discovery API
- **Event Details**: View detailed information about events with images and venue details
- **Favorites**: Mark and manage favorite events with local persistence
- **Multi-language**: Toggle between English and Arabic with proper RTL layout support
- **User Profile**: Display user information and settings
- **Navigation**: Splash → Home → Event Details → Profile flow

### Bonus Features

- **Map Integration**: Interactive map preview in event details
- **Authentication**: Login and signup with mock authentication system
- **Responsive Design**: Adapts to different screen sizes and orientations

## 🛠️ Tech Stack

- **Framework**: React Native with Expo Router
- **State Management**: Zustand for global state
- **Internationalization**: i18next with custom RTL support
- **Local Storage**: AsyncStorage for data persistence
- **Maps**: Expo MapView integration
- **API**: Ticketmaster Discovery API
- **Styling**: Custom theme system with glass morphism design

## 📱 Screenshots

### Home Screen
![Home Screen](/screenshots/home-screen.jpg)
![Login](/screenshots/login.jpg)
![Profile](/screenshots/profile.jpg)
![Event Details](/screenshots/event-details.jpg)

## 🏗️ Project Structure

```
├── app/
│   ├── core/
│   │   ├── hooks/          # Reusable business logic hooks
│   │   ├── i18n/          # Internationalization setup
│   │   └── utils/         # Utility functions
│   ├── components/        # Reusable UI components
│   ├── theme/            # Design system and theming
├── assets/               # Images and static assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Clone the repository**

   ```bash
   git clone [your-repo-url]
   cd city-pulse
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```
   TICKETMASTER_API_KEY=your_ticketmaster_api_key
   ```

4. **Start the development server**

   ```bash
   npx expo start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

### API Setup

1. Register at [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
2. Get your API key
3. Add it to your environment variables

## 🔧 Configuration

### Ticketmaster API

The app uses Ticketmaster Discovery API for event data. Make sure to:

- Register for an API key
- Replace the API key in your environment variables
- Check API rate limits and usage

### Maps Integration

Google Maps integration requires:

- Google Maps API key in `app.json`
- Enable Maps SDK for iOS/Android in Google Console

## 📖 Usage

1. **Search Events**: Enter keywords and city on home screen
2. **View Details**: Tap any event to see detailed information
3. **Add Favorites**: Use the heart icon to save favorite events
4. **Switch Language**: Toggle between English/Arabic in profile
5. **View Profile**: Access user settings and language preferences

## 🌐 Language Support

The app supports:

- **English (LTR)**: Default left-to-right layout
- **Arabic (RTL)**: Right-to-left layout with proper text alignment

Language preference persists across app sessions.

## 💾 Data Storage

User data is stored locally using:

- **AsyncStorage**: For user preferences and favorites
- **Zustand**: For in-memory state management
- **i18next**: For language preferences

## 🏗️ Architecture

### State Management

- **useEvents**: Handles event fetching and caching
- **useFavorites**: Manages favorite events with persistence
- **useAuth**: Mock authentication system
- **useI18n**: Language and RTL state management

### Component Structure

- **Screens**: Main app screens with navigation
- **Components**: Reusable UI components
- **Hooks**: Business logic abstraction
- **Utils**: Helper functions and utilities

## 🔐 Authentication

Currently implements mock authentication with:

- Login/signup forms
- User session management
- Logout functionality
- Profile data storage

## 📱 Responsive Design

The app adapts to:

- Different screen sizes
- Portrait/landscape orientations
- RTL/LTR layouts
- Various device types

## 🐛 Known Issues

- [List any known issues or limitations]

## 🚀 Future Enhancements

- Firebase authentication integration
- Biometric login support
- Push notifications for favorite events
- Social sharing features
- Event calendar integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

No licenses

## 📞 Contact

mr.rayhaan@gmail.com

## 🙏 Acknowledgments

- Ticketmaster API for event data
- Expo team for the development platform
- React Native community for excellent documentation
