import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { DriveProvider } from './src/context/DriveContext';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <DriveProvider>
                    <AppNavigator />
                    <StatusBar style="light" />
                </DriveProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
