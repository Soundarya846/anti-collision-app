import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

// Screens
import SplashIntroScreen from '../screens/onboarding/SplashIntroScreen';
import SplashTwoScreen from '../screens/onboarding/SplashTwoScreen';
import SplashThreeScreen from '../screens/onboarding/SplashThreeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegistrationScreen from '../screens/auth/RegistrationScreen';
import PermissionSetupScreen from '../screens/permissions/PermissionSetupScreen';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import AlertsScreen from '../screens/alerts/AlertsScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import DriveWelcomeScreen from '../screens/drive/DriveWelcomeScreen';
import LiveDriveScreen from '../screens/drive/LiveDriveScreen';
import DriveSummaryScreen from '../screens/drive/DriveSummaryScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const DriveStack = createNativeStackNavigator();

function DashboardTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Dashboard') iconName = focused ? 'speedometer' : 'speedometer-outline';
                    else if (route.name === 'Alerts') iconName = focused ? 'warning' : 'warning-outline';
                    else if (route.name === 'Settings') iconName = focused ? 'settings' : 'settings-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={DashboardScreen} />
            <Tab.Screen name="Alerts" component={AlertsScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
    );
}

function AppNavigator() {
    const { user, loading } = useAuth();

    if (loading) return null; // Or a splash loading component

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
                {!user ? (
                    <>
                        <Stack.Screen name="Splash" component={SplashIntroScreen} />
                        <Stack.Screen name="SplashTwo" component={SplashTwoScreen} />
                        <Stack.Screen name="SplashThree" component={SplashThreeScreen} />
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Registration" component={RegistrationScreen} />
                    </>
                ) : (
                    <>
                        <Stack.Screen name="Permissions" component={PermissionSetupScreen} />
                        <Stack.Screen name="MainTabs" component={DashboardTabs} />
                        <Stack.Screen name="DriveWelcome" component={DriveWelcomeScreen} />
                        <Stack.Screen name="LiveDrive" component={LiveDriveScreen} />
                        <Stack.Screen name="DriveSummary" component={DriveSummaryScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigator;
