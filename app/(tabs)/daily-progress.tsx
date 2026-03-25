import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';

export default function ScanReward() {
  const [truckDistance, setTruckDistance] = useState(800); // Starts at 800m away
  const [bagId, setBagId] = useState("");
  // 🔹 FIX: Renamed from 'history' to 'scanHistory' to prevent web browser conflicts
  const [scanHistory, setScanHistory] = useState<{ date: string, points: number, bag: string }[]>([]);
  const [message, setMessage] = useState("");

  // 🔹 Hackathon Magic: Automatically moves the truck closer while you present
  useEffect(() => {
    const interval = setInterval(() => {
      setTruckDistance((prev) => {
        if (prev <= 150) {
          clearInterval(interval);
          return prev; // Stop at 150m
        }
        return prev - 85; // Move 85 meters closer every second
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    if (truckDistance > 300) {
      setMessage("❌ Cannot submit. Truck is not within 300m.");
      return;
    }

    if (bagId.trim() === "") {
      setMessage("⚠️ Please enter a valid Bag ID.");
      return;
    }

    // Get today's date formatted (e.g., "2026-03-25")
    const today = new Date().toISOString().split('T');

    // Add 20 points to the history for this date
    const newEntry = { date: today, points: 20, bag: bagId };
    
    // 🔹 FIX: Updating the new scanHistory state
    setScanHistory([newEntry, ...scanHistory]);
    
    setMessage(`✅ Bag ${bagId} verified! 20 points added for ${today}.`);
    setBagId(""); // Clear input
  };

  const isLocked = truckDistance > 300;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📍 Live Geofence Drop</Text>

      {/* Radar / Distance Indicator */}
      <View style={[styles.radarCard, isLocked ? styles.radarLocked : styles.radarUnlocked]}>
        <Text style={styles.radarTitle}>Live Truck Distance</Text>
        <Text style={styles.distanceText}>{truckDistance}m</Text>
        <Text style={styles.radarSub}>
          {isLocked ? "🔒 Waiting for truck to enter 300m zone..." : "🔓 Truck is nearby! Ready for drop-off."}
        </Text>
      </View>

      {/* Input Form */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Garbage Bag ID / QR Code:</Text>
        <TextInput
          style={[styles.input, isLocked && styles.inputDisabled]}
          placeholder={isLocked ? "Locked..." : "Enter Bag ID (e.g. BAG-992)"}
          placeholderTextColor="#64748b"
          value={bagId}
          onChangeText={setBagId}
          editable={!isLocked} // Disables typing if truck is far
        />

        <TouchableOpacity 
          style={[styles.button, isLocked && styles.buttonDisabled]} 
          onPress={handleSubmit}
          disabled={isLocked} // Disables clicking if truck is far
        >
          <Text style={styles.buttonText}>Submit & Claim 20 Points</Text>
        </TouchableOpacity>
      </View>

      {/* Status Message */}
      {message ? <Text style={styles.message}>{message}</Text> : null}

      {/* Points History */}
      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>📅 Your Daily Points</Text>
        
        {/* 🔹 FIX: Mapping over scanHistory instead of history */}
        {scanHistory.length === 0 ? (
          <Text style={styles.emptyText}>No bags submitted today.</Text>
        ) : (
          scanHistory.map((item, index) => (
            <View key={index} style={styles.historyRow}>
              <Text style={styles.historyDate}>{item.date}</Text>
              <Text style={styles.historyBag}>ID: {item.bag}</Text>
              <Text style={styles.historyPoints}>+{item.points} pts</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#020617', padding: 20, alignItems: 'center' },
  title: { color: '#22c55e', fontSize: 26, fontWeight: 'bold', marginTop: 40, marginBottom: 20 },
  
  radarCard: { padding: 20, borderRadius: 15, width: '100%', alignItems: 'center', borderWidth: 2, marginBottom: 30 },
  radarLocked: { backgroundColor: '#1e293b', borderColor: '#ef4444' }, // Red border when far
  radarUnlocked: { backgroundColor: '#14532d', borderColor: '#22c55e' }, // Green border when near
  radarTitle: { color: '#94a3b8', fontSize: 16, marginBottom: 5 },
  distanceText: { color: 'white', fontSize: 48, fontWeight: 'bold' },
  radarSub: { color: 'white', marginTop: 10, fontSize: 14, textAlign: 'center' },

  formContainer: { width: '100%', marginBottom: 20 },
  label: { color: '#94a3b8', marginBottom: 8, fontSize: 16 },
  input: { backgroundColor: '#111827', color: 'white', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#334155', fontSize: 16 },
  inputDisabled: { backgroundColor: '#0f172a', opacity: 0.5 },
  
  button: { backgroundColor: '#22c55e', padding: 15, borderRadius: 10, marginTop: 15, alignItems: 'center' },
  buttonDisabled: { backgroundColor: '#334155' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  message: { color: '#fbbf24', fontSize: 16, marginVertical: 10, textAlign: 'center' },

  historyContainer: { width: '100%', marginTop: 20, borderTopWidth: 1, borderColor: '#334155', paddingTop: 20 },
  historyTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  emptyText: { color: '#64748b', fontStyle: 'italic' },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#111827', padding: 15, borderRadius: 10, marginBottom: 10 },
  historyDate: { color: '#94a3b8' },
  historyBag: { color: 'white' },
  historyPoints: { color: '#22c55e', fontWeight: 'bold' }
});