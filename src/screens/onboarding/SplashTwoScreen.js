import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function SplashTwoScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.skipContainer}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.imageContainer}>
                    <Ionicons name="shield-checkmark-outline" size={120} color={colors.primary} />
                </View>
                <Text style={styles.title}>Real-time Protection</Text>
                <Text style={styles.description}>
                    Our advanced AI algorithms monitor the road 24/7, providing instant alerts for potential hazards and collisions.
                </Text>
            </View>

            <View style={styles.footer}>
                <View style={styles.dots}>
                    <View style={styles.dotInactive} />
                    <View style={styles.dotActive} />
                    <View style={styles.dotInactive} />
                </View>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('SplashThree')}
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
        backgroundColor: 'rgba(0, 122, 255, 0.1)',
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
