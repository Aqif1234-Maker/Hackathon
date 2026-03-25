import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

// Simulated coordinates (Sawantwadi/Charathe region)
const WARD_ROUTE = [
  { latitude: 15.9080, longitude: 73.8190 },
  { latitude: 15.9095, longitude: 73.8195 },
  { latitude: 15.9110, longitude: 73.8205 },
  { latitude: 15.9125, longitude: 73.8200 },
  { latitude: 15.9135, longitude: 73.8185 },
  { latitude: 15.9120, longitude: 73.8170 },
  { latitude: 15.9090, longitude: 73.8175 },
];

export default function LiveMap() {
  const [truckPos, setTruckPos] = useState(WARD_ROUTE[0]);
  const [targetIndex, setTargetIndex] = useState(1);
  const [eta, setEta] = useState(14); // Mock ETA in minutes

  // 🔹 Smooth Truck Movement Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTruckPos((currentPos) => {
        const targetPos = WARD_ROUTE[targetIndex];

        const dLat = targetPos.latitude - currentPos.latitude;
        const dLon = targetPos.longitude - currentPos.longitude;

        // If close to target, move to next point
        if (Math.abs(dLat) < 0.0001 && Math.abs(dLon) < 0.0001) {
          setTargetIndex((prev) => (prev + 1) % WARD_ROUTE.length); // loop route
          setEta((prev) => (prev > 2 ? prev - 1 : 14)); // cycle ETA
          return targetPos;
        }

        // Move 5% closer each interval
        return {
          latitude: currentPos.latitude + dLat * 0.05,
          longitude: currentPos.longitude + dLon * 0.05,
        };
      });
    }, 500);

    return () => clearInterval(interval);
  }, [targetIndex]);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 15.9100,
          longitude: 73.8190,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
        customMapStyle={darkMapStyle}
        provider="google"
      >
        {/* Route Polyline */}
        <Polyline
          coordinates={WARD_ROUTE}
          strokeColor="#334155"
          strokeWidth={4}
          lineDashPattern={[10, 5]} // Fixed: dash pattern array
        />

        {/* Moving Truck */}
        <Marker coordinate={truckPos} anchor={{ x: 0.5, y: 0.5 }}>
          <View style={styles.truckIconContainer}>
            <Text style={{ fontSize: 24 }}>🚛</Text>
          </View>
        </Marker>

        {/* User Home Location */}
        <Marker coordinate={{ latitude: 15.9095, longitude: 73.8180 }} title="Your Ward Area">
          <View style={styles.homeIconContainer}>
            <Text style={{ fontSize: 20 }}>📍</Text>
          </View>
        </Marker>
      </MapView>

      {/* Overlay Dashboard */}
      <View style={styles.dashboard}>
        <Text style={styles.wardTitle}>Ward 4 Collection</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Status</Text>
            <Text style={styles.statValueGreen}>On Route</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Est. Arrival</Text>
            <Text style={styles.statValueWhite}>{eta} mins</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  map: { width: Dimensions.get('window').width, height: Dimensions.get('window').height },

  truckIconContainer: {
    backgroundColor: '#22c55e',
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'white',
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  homeIconContainer: {
    backgroundColor: '#1e293b',
    padding: 5,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#64748b',
  },

  dashboard: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#111827',
    width: '90%',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  wardTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { color: '#94a3b8', fontSize: 12, marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1 },
  statValueGreen: { color: '#22c55e', fontSize: 20, fontWeight: 'bold' },
  statValueWhite: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  divider: { width: 1, height: '100%', backgroundColor: '#334155' },
});

// Dark Map Style
const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#020617' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#212a37' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#334155' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
];