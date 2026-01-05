import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { useDrive } from '../../context/DriveContext';
import { Ionicons } from '@expo/vector-icons';

export default function DriveSummaryScreen({ navigation }) {
    const { driveStats } = useDrive();

    const handleHome = () => {
        navigation.navigate('MainTabs', { screen: 'Dashboard' });
    };

    const SummaryItem = ({ label, value, icon, color }) => (
        <View style={styles.item}>
            <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
                <Ionicons name={icon} size={24} color={color} />
            </View>
            <View>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.value}>{value}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Ionicons name="flag-outline" size={60} color={colors.text} />
                    <Text style={styles.title}>Drive Complete</Text>
                    <Text style={styles.subtitle}>Good job! You kept the risk level low.</Text>
                </View>

                <View style={styles.card}>
                    <SummaryItem
                        label="Duration"
                        value={`${Math.floor(driveStats.duration / 60)} mins`}
                        icon="time-outline"
                        color={colors.primary}
                    />
                    <SummaryItem
                        label="Distance"
                        value={`${driveStats.distance.toFixed(1)} km`}
                        icon="map-outline"
                        color={colors.success}
                    />
                    <SummaryItem
                        label="Alerts Avoided"
                        value={`${driveStats.alerts.length}`}
                        icon="shield-checkmark-outline"
                        color={driveStats.alerts.length > 0 ? colors.warning : colors.success}
                    />
                </View>

                <View style={styles.alertList}>
                    <Text style={styles.sectionHeader}>Incident Log</Text>
                    {driveStats.alerts.length === 0 ? (
                        <Text style={styles.noAlerts}>No incidents reported.</Text>
                    ) : (
                        driveStats.alerts.map((alert, index) => (
                            <View key={index} style={styles.alertItem}>
                                <Text style={styles.alertType}>{alert.type}</Text>
                                <Text style={styles.alertTime}>{alert.time}</Text>
                            </View>
                        ))
                    )}
                </View>

                <TouchableOpacity style={styles.button} onPress={handleHome}>
                    <Text style={styles.buttonText}>Return to Dashboard</Text>
                </TouchableOpacity>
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
        padding: 20,
        paddingBottom: 40
    },
    header: {
        alignItems: 'center',
        marginVertical: 40
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 20,
        marginBottom: 10
    },
    subtitle: {
        color: colors.textSecondary,
        fontSize: 16,
        textAlign: 'center'
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        marginBottom: 30
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20
    },
    label: {
        color: colors.textSecondary,
        fontSize: 14
    },
    value: {
        color: colors.text,
        fontSize: 22,
        fontWeight: 'bold'
    },
    alertList: {
        marginBottom: 40
    },
    sectionHeader: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15
    },
    noAlerts: {
        color: colors.textSecondary,
        fontStyle: 'italic'
    },
    alertItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: colors.border
    },
    alertType: {
        color: colors.text,
        fontSize: 16
    },
    alertTime: {
        color: colors.textSecondary
    },
    button: {
        backgroundColor: colors.primary,
        padding: 20,
        borderRadius: 15,
        alignItems: 'center'
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    }
});
