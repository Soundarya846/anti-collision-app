import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';

export default function RegistrationScreen({ navigation }) {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        phone: '',
        email: '',
        vehicle: '',
        emergencyContact1: '',
        emergencyContact2: '',
        emergencyContact3: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();

    const handleRegister = async () => {
        if (!formData.email || !formData.password || !formData.name) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }
        setLoading(true);
        try {
            await register(formData.email, formData.password);
            // Success is handled by AuthContext, but we might want to navigate to Permissions manually or let the flow handle it.
            // The AppNavigator checks !user, so once registered (logged in), it switches stacks.
        } catch (error) {
            Alert.alert('Registration Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const updateField = (key, value) => setFormData(prev => ({ ...prev, [key]: value }));

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <Text style={styles.title}>Create Account</Text>
                <Text style={styles.subtitle}>Join the safety network</Text>

                <View style={styles.form}>
                    <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('name', t)} />
                    <TextInput style={styles.input} placeholder="Age" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('age', t)} keyboardType="numeric" />
                    <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('phone', t)} keyboardType="phone-pad" />
                    <TextInput style={styles.input} placeholder="Vehicle Model" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('vehicle', t)} />

                    <Text style={styles.sectionHeader}>Emergency Contacts (3)</Text>
                    <TextInput style={styles.input} placeholder="Contact 1 (Name & Phone)" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('emergencyContact1', t)} />
                    <TextInput style={styles.input} placeholder="Contact 2 (Name & Phone)" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('emergencyContact2', t)} />
                    <TextInput style={styles.input} placeholder="Contact 3 (Name & Phone)" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('emergencyContact3', t)} />

                    <Text style={styles.sectionHeader}>Credentials</Text>
                    <TextInput style={styles.input} placeholder="Email" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('email', t)} keyboardType="email-address" />
                    <TextInput style={styles.input} placeholder="Password" placeholderTextColor={colors.textSecondary} onChangeText={t => updateField('password', t)} secureTextEntry />

                    <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
                        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Register</Text>}
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.link}>Already have an account? Login</Text>
                    </TouchableOpacity>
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
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 20,
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: colors.textSecondary,
        marginBottom: 30,
    },
    form: {
        gap: 15
    },
    sectionHeader: {
        color: colors.primary,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5
    },
    input: {
        backgroundColor: colors.surface,
        borderRadius: 8,
        padding: 15,
        color: colors.text,
        borderWidth: 1,
        borderColor: colors.border,
    },
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    link: {
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 10
    }
});
