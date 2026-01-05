import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { useDrive } from '../../context/DriveContext';
import { Ionicons } from '@expo/vector-icons';

export default function DriveWelcomeScreen({ navigation }) {
    const { startDrive } = useDrive();

    const handleStart = () => {
        startDrive();
        navigation.replace('LiveDrive');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconRing}>
                    <Ionicons name="scan-outline" size={80} color={colors.primary} />
                </View>
                <Text style={styles.title}>System Calibrated</Text>
                <Text style={styles.subtitle}>Sensors are active and monitoring your surroundings.</Text>

                <View style={styles.checklist}>
                    <View style={styles.checkItem}>
                        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                        <Text style={styles.checkText}>GPS Signal Strong</Text>
                    </View>
                    <View style={styles.checkItem}>
                        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                        <Text style={styles.checkText}>Sensors Active</Text>
                    </View>
                    <View style={styles.checkItem}>
                        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                        <Text style={styles.checkText}>AI Monitoring On</Text>
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.button} onPress={handleStart}>
                    <Text style={styles.buttonText}>START DRIVING</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    iconRing: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 2,
        borderColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
        backgroundColor: 'rgba(0, 122, 255, 0.1)'
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 10
    },
    subtitle: {
        fontSize: 16,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: 40
    },
    checklist: {
        alignSelf: 'stretch',
        paddingHorizontal: 40
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15
    },
    checkText: {
        color: colors.text,
        fontSize: 18,
        marginLeft: 15
    },
    footer: {
        marginBottom: 20
    },
    button: {
        backgroundColor: colors.success,
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: 15
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: 1
    },
    cancelBtn: {
        alignItems: 'center',
        padding: 15
    },
    cancelText: {
        color: colors.textSecondary,
        fontSize: 16
    }
});
