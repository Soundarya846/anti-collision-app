import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { firestore } from '../../services/firebase/config';

export default function AlertsScreen() {
    const [alerts, setAlerts] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const fetchAlerts = async () => {
        setRefreshing(true);
        // Mock fetch
        setTimeout(() => {
            setAlerts([
                { id: '1', type: 'Collision Warning', date: 'Just now', severity: 'High' },
                { id: '2', type: 'Speed Limit Exceeded', date: '2 hours ago', severity: 'Medium' },
                { id: '3', type: 'Hard Braking', date: 'Yesterday', severity: 'Low' },
            ]);
            setRefreshing(false);
        }, 1000);
    };

    useEffect(() => {
        fetchAlerts();
    }, []);

    const AlertItem = ({ item }) => (
        <View style={[styles.item, { borderLeftColor: item.severity === 'High' ? colors.secondary : colors.warning }]}>
            <View style={styles.iconBox}>
                <Ionicons name="warning" size={24} color={item.severity === 'High' ? colors.secondary : colors.warning} />
            </View>
            <View style={styles.info}>
                <Text style={styles.title}>{item.type}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: item.severity === 'High' ? 'rgba(255, 59, 48, 0.2)' : 'rgba(255, 149, 0, 0.2)' }]}>
                <Text style={[styles.badgeText, { color: item.severity === 'High' ? colors.secondary : colors.warning }]}>{item.severity}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.headerTitle}>Safety Alerts</Text>
            <FlatList
                data={alerts}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <AlertItem item={item} />}
                contentContainerStyle={styles.list}
                refreshing={refreshing}
                onRefresh={fetchAlerts}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Ionicons name="checkmark-circle-outline" size={60} color={colors.success} />
                        <Text style={styles.emptyText}>No alerts. You are driving safely!</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 20
    },
    list: {
        paddingBottom: 20
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        marginBottom: 15,
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4
    },
    iconBox: {
        marginRight: 15
    },
    info: {
        flex: 1
    },
    title: {
        color: colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4
    },
    date: {
        color: colors.textSecondary,
        fontSize: 12
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20
    },
    badgeText: {
        fontSize: 12,
        fontWeight: 'bold'
    },
    empty: {
        alignItems: 'center',
        marginTop: 100
    },
    emptyText: {
        color: colors.textSecondary,
        marginTop: 20,
        fontSize: 16
    }
});
