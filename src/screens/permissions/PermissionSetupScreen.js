import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

export default function PermissionSetupScreen({ navigation }) {
    const [permissions, setPermissions] = useState({
        gps: false,
        bluetooth: false,
        microphone: false,
        motion: false
    });

    const toggleSwitch = (key) => setPermissions(prev => ({ ...prev, [key]: !prev[key] }));

    const handleContinue = () => {
        // In a real app, request actual permissions here
        navigation.replace('MainTabs');
    };

    const PermissionItem = ({ label, pKey }) => (
        <View style={styles.item}>
            <Text style={styles.itemText}>{label}</Text>
            <Switch
                trackColor={{ false: "#767577", true: colors.success }}
                thumbColor={permissions[pKey] ? "#fff" : "#f4f3f4"}
                onValueChange={() => toggleSwitch(pKey)}
                value={permissions[pKey]}
            />
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Safety Permissions</Text>
            <Text style={styles.subtitle}>To protect you, ACNDrive needs access to the following sensors.</Text>

            <View style={styles.list}>
                <PermissionItem label="GPS Location (Speed & Maps)" pKey="gps" />
                <PermissionItem label="Bluetooth (Nearby Vehicles)" pKey="bluetooth" />
                <PermissionItem label="Microphone (Voice Alerts)" pKey="microphone" />
                <PermissionItem label="Motion Sensors (Crash Detection)" pKey="motion" />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleContinue}>
                <Text style={styles.buttonText}>Enable Selected & Continue</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 40,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: colors.textSecondary,
        marginBottom: 40,
        lineHeight: 22
    },
    list: {
        gap: 20,
        marginBottom: 40
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border
    },
    itemText: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '600'
    },
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
