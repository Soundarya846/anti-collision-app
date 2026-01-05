import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
    const { logout, user } = useAuth();
    const [updateStatus, setUpdateStatus] = React.useState('Update');

    const handleLogout = async () => {
        await logout();
        // AppNavigator will detect user null and switch stacks
    };

    const SettingItem = ({ icon, label, color = colors.text }) => (
        <TouchableOpacity style={styles.item}>
            <View style={styles.itemLeft}>
                <View style={[styles.iconBox, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                    <Ionicons name={icon} size={20} color={colors.primary} />
                </View>
                <Text style={[styles.label, { color }]}>{label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.headerTitle}>Settings</Text>

            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Account</Text>
                    <View style={styles.profileCard}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{user?.displayName?.[0] || 'U'}</Text>
                        </View>
                        <View>
                            <Text style={styles.profileName}>{user?.displayName || 'User'}</Text>
                            <Text style={styles.profileEmail}>{user?.email}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>System</Text>
                    <SettingItem icon="notifications-outline" label="Alert Sensitivity" />
                    <SettingItem icon="volume-high-outline" label="Sound & Voice" />
                    <SettingItem icon="shield-checkmark-outline" label="Permissions" />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>About</Text>
                    <SettingItem icon="document-text-outline" label="Privacy Policy" />
                    <SettingItem icon="information-circle-outline" label="System Status: Online" />

                    <TouchableOpacity style={styles.item} onPress={() => {
                        if (updateStatus === 'Update') {
                            setUpdateStatus('Updating...');
                            // Simulate update
                            let progress = 0;
                            const interval = setInterval(() => {
                                progress += 0.1;
                                if (progress >= 1) {
                                    clearInterval(interval);
                                    setUpdateStatus('Completed');
                                }
                            }, 200);
                        }
                    }}>
                        <View style={styles.itemLeft}>
                            <View style={[styles.iconBox, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                                <Ionicons name="cloud-download-outline" size={20} color={colors.primary} />
                            </View>
                            <View>
                                <Text style={styles.label}>System Update</Text>
                                <Text style={[styles.subLabel, { color: updateStatus === 'Completed' ? colors.success : colors.textSecondary }]}>
                                    {updateStatus === 'Update' ? 'Check for updates' : updateStatus}
                                </Text>
                            </View>
                        </View>
                        {updateStatus === 'Update' && <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />}
                        {updateStatus === 'Completed' && <Ionicons name="checkmark-circle" size={20} color={colors.success} />}
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                <Text style={styles.version}>ACNDrive v1.0.0 (Build 2401)</Text>
            </ScrollView>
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
    scroll: {
        paddingBottom: 40
    },
    section: {
        marginBottom: 30
    },
    sectionHeader: {
        color: colors.textSecondary,
        marginBottom: 10,
        textTransform: 'uppercase',
        fontSize: 12
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 15,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.border
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15
    },
    avatarText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold'
    },
    profileName: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold'
    },
    profileEmail: {
        color: colors.textSecondary,
        fontSize: 14
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.surface,
        padding: 15,
        marginBottom: 10,
        borderRadius: 12,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconBox: {
        width: 35,
        height: 35,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15
    },
    label: {
        fontSize: 16,
        fontWeight: '500'
    },
    subLabel: {
        fontSize: 12,
        marginTop: 2
    },
    logoutBtn: {
        backgroundColor: 'rgba(255, 59, 48, 0.1)',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        borderWidth: 1,
        borderColor: colors.secondary
    },
    logoutText: {
        color: colors.secondary,
        fontWeight: 'bold',
        fontSize: 16
    },
    version: {
        textAlign: 'center',
        color: colors.textSecondary,
        fontSize: 12,
        marginTop: 20
    }
});
