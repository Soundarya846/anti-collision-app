import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

export default function SplashIntroScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Text style={styles.iconText}>🛡️</Text>
                </View>
                <Text style={styles.title}>ACNDrive</Text>
                <Text style={styles.subtitle}>AI-Powered Anti-Collision Safety System</Text>
                <View style={styles.features}>
                    <Text style={styles.featureItem}>• Real-time Hazard Detection</Text>
                    <Text style={styles.featureItem}>• AI Driving Companion</Text>
                    <Text style={styles.featureItem}>• Instant Emergency Alerts</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <View style={styles.dots}>
                    <View style={styles.dotActive} />
                    <View style={styles.dotInactive} />
                    <View style={styles.dotInactive} />
                </View>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('SplashTwo')}
                >
                    <Text style={styles.buttonText}>Next</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        width: 100,
        height: 100,
        backgroundColor: colors.surface,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        borderWidth: 2,
        borderColor: colors.primary
    },
    iconText: {
        fontSize: 40
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: 40,
    },
    features: {
        alignItems: 'flex-start'
    },
    featureItem: {
        color: colors.text,
        fontSize: 16,
        marginBottom: 10
    },
    footer: {
        marginBottom: 20
    },
    dots: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20
    },
    dotActive: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
        marginHorizontal: 5
    },
    dotInactive: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.border,
        marginHorizontal: 5
    },
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
