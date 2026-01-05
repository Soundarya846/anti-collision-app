import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { useDrive } from '../../context/DriveContext';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';

export default function LiveDriveScreen({ navigation }) {
    const { driveStats, stopDrive, timer } = useDrive();
    const [showMap, setShowMap] = useState(false);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleStop = () => {
        stopDrive();
        navigation.replace('DriveSummary');
    };

    const getRiskColor = () => {
        if (driveStats.riskLevel === 'High') return colors.secondary;
        if (driveStats.riskLevel === 'Medium') return colors.warning;
        return colors.success;
    };

    return (
        <View style={styles.container}>
            {/* Top Bar */}
            <SafeAreaView edges={['top']} style={styles.topBar}>
                <View style={styles.statusBox}>
                    <View style={[styles.statusDot, { backgroundColor: getRiskColor() }]} />
                    <Text style={styles.statusText}>{driveStats.riskLevel} Risk</Text>
                </View>
                <Text style={styles.timer}>{formatTime(timer)}</Text>
            </SafeAreaView>

            {/* Main Display */}
            {showMap ? (
                <View style={styles.mapContainer}>
                    <MapView
                        style={styles.map}
                        initialRegion={{
                            latitude: 37.78825,
                            longitude: -122.4324,
                            latitudeDelta: 0.0922,
                            longitudeDelta: 0.0421,
                        }}
                    >
                        <Marker coordinate={{ latitude: 37.78825, longitude: -122.4324 }} title="My Car" />
                    </MapView>
                    <View style={styles.mapOverlay}>
                        <Text style={styles.mapSpeed}>{driveStats.speed}</Text>
                        <Text style={styles.mapUnit}>KM/H</Text>
                    </View>
                </View>
            ) : (
                <View style={styles.dashboard}>
                    <View style={styles.speedCircle}>
                        <Text style={styles.speedValue}>{driveStats.speed}</Text>
                        <Text style={styles.speedLabel}>KM/H</Text>
                    </View>

                    <View style={styles.statsGrid}>
                        <View style={styles.statItem}>
                            <Text style={styles.statLabel}>DISTANCE</Text>
                            <Text style={styles.statVal}>{driveStats.distance.toFixed(1)} km</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statLabel}>ALERTS</Text>
                            <Text style={styles.statVal}>{driveStats.alerts.length}</Text>
                        </View>
                    </View>
                </View>
            )}

            {/* Alert Overlay */}
            {driveStats.riskLevel === 'High' && (
                <View style={styles.alertOverlay}>
                    <Ionicons name="warning" size={50} color="#fff" />
                    <Text style={styles.alertText}>COLLISION WARNING</Text>
                </View>
            )}

            {/* Controls */}
            <View style={styles.controls}>
                <TouchableOpacity style={styles.mapBtn} onPress={() => setShowMap(!showMap)}>
                    <Ionicons name={showMap ? "speedometer-outline" : "map-outline"} size={30} color="#fff" />
                    <Text style={styles.btnLabel}>{showMap ? "Dash" : "Map"}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.stopBtn} onPress={handleStop} onLongPress={handleStop}>
                    <View style={styles.stopInner} />
                    <Text style={styles.stopText}>STOP</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.voiceBtn}>
                    <Ionicons name="mic-outline" size={30} color="#fff" />
                    <Text style={styles.btnLabel}>Voice</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: colors.surface
    },
    statusBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 20
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 8
    },
    statusText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
        textTransform: 'uppercase'
    },
    timer: {
        color: colors.text,
        fontSize: 24,
        fontWeight: 'bold',
        fontVariant: ['tabular-nums']
    },
    dashboard: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    speedCircle: {
        width: 250,
        height: 250,
        borderRadius: 125,
        borderWidth: 4,
        borderColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 122, 255, 0.05)',
        marginBottom: 50
    },
    speedValue: {
        fontSize: 100,
        fontWeight: 'bold',
        color: '#fff',
    },
    speedLabel: {
        fontSize: 20,
        color: colors.textSecondary,
        marginTop: -10
    },
    statsGrid: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-around'
    },
    statItem: {
        alignItems: 'center'
    },
    statLabel: {
        color: colors.textSecondary,
        fontSize: 14,
        letterSpacing: 2
    },
    statVal: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 5
    },
    mapContainer: {
        flex: 1
    },
    map: {
        width: '100%',
        height: '100%'
    },
    mapOverlay: {
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center'
    },
    mapSpeed: {
        color: '#fff',
        fontSize: 30,
        fontWeight: 'bold'
    },
    mapUnit: {
        color: colors.textSecondary,
        fontSize: 10
    },
    alertOverlay: {
        position: 'absolute',
        top: 150,
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        zIndex: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 20
    },
    alertText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 20,
        marginTop: 10
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingBottom: 40,
        paddingTop: 20,
        backgroundColor: colors.surface
    },
    mapBtn: {
        alignItems: 'center'
    },
    voiceBtn: {
        alignItems: 'center'
    },
    btnLabel: {
        color: colors.textSecondary,
        fontSize: 12,
        marginTop: 5
    },
    stopBtn: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.secondary,
        borderWidth: 4,
        borderColor: 'rgba(255, 59, 48, 0.3)'
    },
    stopInner: {
        width: 30,
        height: 30,
        backgroundColor: '#fff',
        borderRadius: 4
    },
    stopText: {
        position: 'absolute',
        bottom: -25,
        color: colors.secondary,
        fontWeight: 'bold',
        fontSize: 14
    }
});
