import React, { createContext, useState, useContext, useEffect } from 'react';

const DriveContext = createContext({});

export const useDrive = () => useContext(DriveContext);

export const DriveProvider = ({ children }) => {
    const [isDriving, setIsDriving] = useState(false);
    const [driveStats, setDriveStats] = useState({
        speed: 0,
        distance: 0,
        duration: 0,
        riskLevel: 'Low',
        alerts: [],
    });
    const [timer, setTimer] = useState(0);

    // Mock driving loop
    useEffect(() => {
        let interval;
        if (isDriving) {
            interval = setInterval(() => {
                setTimer((t) => t + 1);

                // Randomly simulate speed changes
                const currentSpeed = Math.floor(Math.random() * 20) + 40; // 40-60 km/h

                // Accumulate distance (approx calculation)
                // distance += speed * time

                setDriveStats((prev) => {
                    const newDistance = prev.distance + (currentSpeed / 3600); // km per second approx

                    // Random alert generation
                    let newAlerts = prev.alerts;
                    const random = Math.random();
                    if (random > 0.98) {
                        newAlerts = [...prev.alerts, {
                            id: Date.now(),
                            type: 'Collision Warning',
                            severity: 'High',
                            time: new Date().toLocaleTimeString()
                        }];
                    }

                    return {
                        ...prev,
                        speed: currentSpeed,
                        distance: newDistance,
                        duration: prev.duration + 1,
                        alerts: newAlerts,
                        riskLevel: currentSpeed > 55 ? 'High' : (currentSpeed > 45 ? 'Medium' : 'Low')
                    };
                });

            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isDriving]);

    const startDrive = () => {
        setDriveStats({ speed: 0, distance: 0, duration: 0, riskLevel: 'Low', alerts: [] });
        setTimer(0);
        setIsDriving(true);
    };

    const stopDrive = () => setIsDriving(false);

    return (
        <DriveContext.Provider value={{ isDriving, driveStats, startDrive, stopDrive, timer }}>
            {children}
        </DriveContext.Provider>
    );
};
