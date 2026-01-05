import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function SplashThreeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.skipContainer}>
                {/* Placeholder for alignment */}
                <Text style={[styles.skipText, { opacity: 0 }]}>Skip</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.imageContainer}>
                    <Ionicons name="car-sport-outline" size={120} color={colors.success} />
                </View>
                <Text style={styles.title}>Drive with Confidence</Text>
                <Text style={styles.description}>
                    Get detailed drive reports, safety scores, and personalized tips to become a safer driver every day.
                </Text>
            </View>

            <View style={styles.footer}>
                <View style={styles.dots}>
                    <View style={styles.dotInactive} />
                    <View style={styles.dotInactive} />
                    <View style={styles.dotActive} />
                </View>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Login')}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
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
    skipContainer: {
        alignItems: 'flex-end',
        paddingVertical: 10
    },
    skipText: {
        color: colors.textSecondary,
        fontSize: 16
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        marginBottom: 40,
        width: 200,
        height: 200,
        backgroundColor: 'rgba(52, 199, 89, 0.1)',
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 15,
        textAlign: 'center',
    },
    description: {
        fontSize: 16,
        color: colors.textSecondary,
        textAlign: 'center',
        paddingHorizontal: 20,
        lineHeight: 24,
    },
    footer: {
        marginBottom: 20,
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
