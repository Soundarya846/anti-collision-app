import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen({ navigation }) {
    const { user } = useAuth();
    const userName = user?.displayName || 'Driver';

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hello, {userName} 👋</Text>
                        <Text style={styles.subGreeting}>Ready for a safe drive?</Text>
                    </View>
                    <TouchableOpacity style={styles.profileBtn} onPress={() => navigation.navigate('Settings')}>
                        <Ionicons name="person-circle" size={40} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                {/* Start Drive Card */}
                <TouchableOpacity
                    style={styles.driveCard}
                    onPress={() => navigation.navigate('DriveWelcome')}
                    activeOpacity={0.9}
                >
                    <View style={styles.driveIconBg}>
                        <Ionicons name="car-sport" size={40} color="#fff" />
                    </View>
                    <Text style={styles.driveTitle}>Start New Drive</Text>
                    <Text style={styles.driveSubtitle}>Tap to activate AI Safety Companion</Text>
                </TouchableOpacity>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Ionicons name="time-outline" size={24} color={colors.primary} />
                        <Text style={styles.statValue}>12.5 hrs</Text>
                        <Text style={styles.statLabel}>Total Driven</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="shield-check-outline" size={24} color={colors.success} />
                        <Text style={styles.statValue}>98%</Text>
                        <Text style={styles.statLabel}>Safety Score</Text>
                    </View>
                </View>

                {/* Risk Monitor */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Current Risk Forecast</Text>
                    <View style={styles.riskCard}>
                        <View style={[styles.progressBar, { width: '20%' }]} />
                        <Text style={styles.riskText}>Low Risk</Text>
                        <Text style={styles.riskDesc}>Weather and traffic conditions are optimal.</Text>
                    </View>
                </View>

                {/* AI Tips */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>AI Safety Tips</Text>
                    <View style={styles.tipCard}>
                        <Ionicons name="bulb-outline" size={24} color={colors.warning} />
                        <Text style={styles.tipText}>School zone nearby. Recommended speed: 30 km/h.</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scroll: {
        padding: 20
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30
    },
    greeting: {
        color: colors.text,
        fontSize: 24,
        fontWeight: 'bold'
    },
    subGreeting: {
        color: colors.textSecondary,
        fontSize: 16
    },
    driveCard: {
        backgroundColor: colors.primary,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        marginBottom: 30,
        elevation: 5,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10
    },
    driveIconBg: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15
    },
    driveTitle: {
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 5
    },
    driveSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30
    },
    statCard: {
        flex: 0.48,
        backgroundColor: colors.surface,
        padding: 15,
        borderRadius: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border
    },
    statValue: {
        color: colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 10
    },
    statLabel: {
        color: colors.textSecondary,
        fontSize: 12
    },
    section: {
        marginBottom: 25
    },
    sectionTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15
    },
    riskCard: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 15,
        borderWidth: 1,
        borderColor: colors.border
    },
    progressBar: {
        height: 6,
        backgroundColor: colors.success,
        borderRadius: 3,
        marginBottom: 10
    },
    riskText: {
        color: colors.success,
        fontWeight: 'bold',
        marginBottom: 5
    },
    riskDesc: {
        color: colors.textSecondary,
        fontSize: 14
    },
    tipCard: {
        backgroundColor: 'rgba(255, 149, 0, 0.1)',
        borderColor: colors.warning,
        borderWidth: 1,
        borderRadius: 12,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    tipText: {
        color: colors.text,
        flex: 1,
        lineHeight: 20
    }
});
