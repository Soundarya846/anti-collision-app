# ACNDrive - Anti-Collision Safety System

ACNDrive is a production-grade React Native application designed for road safety, featuring real-time risk monitoring, AI driving companionship, and incident alerts.

## Features

- **Safety-First UI**: High-contrast, dark mode design for optimal visibility while driving.
- **Driving Companion**: Real-time speed, distance, and risk level monitoring.
- **Mocked Sensor Data**: Simulates GPS, Bluetooth, and Motion sensors for demonstration.
- **Incident Alerts**: Visual and audio feedback for high-risk situations (Collision Warning, etc.).
- **Firebase Integration**: Mocked Auth and Firestore services ready for backend connection.

## Tech Stack

- **Frontend**: React Native (Expo)
- **Navigation**: React Navigation (Native Stack + Bottom Tabs)
- **State Management**: React Context API
- **Maps**: react-native-maps
- **Styling**: StyleSheet + Custom Theme

## Folder Structure

```
src/
 ├── navigation/      # AppNavigator, TabNavigator
 ├── screens/         # All screen components
 │    ├── auth/       # Login, Registration
 │    ├── dashboard/  # Main Dashboard
 │    ├── drive/      # Live Driving Loop
 │    ...
 ├── components/      # Reusable UI components
 ├── context/         # AuthContext, DriveContext
 ├── services/        # Mock Firebase & Sensor services
 └── theme/           # Colors, Layout, Typography
```

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run the App**:
    ```bash
    npx expo start
    ```
    - Press `a` for Android Emulator
    - Press `i` for iOS Simulator
    - Scan QR code with Expo Go on physical device

## Demo Flow

1.  **Splash**: Launch app to see intro.
2.  **Auth**: Log in with any email (mock success) or Register.
3.  **Permissions**: Toggle simulated permissions.
4.  **Dashboard**: View user stats.
5.  **Drive**: Tap "Start Drive" -> View interactive dashboard -> "Map" -> "Stop".
6.  **Alerts**: Check the alerts tab for incident logs.

## Mock Data

The app uses simulated data generators in `src/context/DriveContext.js` to mimic real-world driving conditions without needing physical sensors connected.
