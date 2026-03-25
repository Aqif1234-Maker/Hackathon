import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';

// Replace this with your deployed Google Apps Script GET URL
const GOOGLE_SHEET_API = "https://script.google.com/macros/s/AKfycbxJ-JS6eFs7ZH8JBJaLN9gTmoR_cXImdJWkDNxAgnvoF61Wa7t7xOVovNYiL-_Bzgk/exec";

export default function Track() {
  const [bagId, setBagId] = useState('');
  const [status, setStatus] = useState('Not Disposed');
  const [progress, setProgress] = useState(50);

  const fetchStatus = async () => {
    if (!bagId) return Alert.alert('Enter Bag ID');
    try {
      const res = await fetch(`${GOOGLE_SHEET_API}?bagId=${bagId}`);
      const text = await res.text();

      if (text === 'Disposed') setProgress(100);
      else setProgress(50);

      setStatus(text);
    } catch (error) {
      Alert.alert('Error fetching status', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚛 Live Waste Tracking</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Bag ID"
        placeholderTextColor="#94a3b8"
        value={bagId}
        onChangeText={setBagId}
      />

      <TouchableOpacity style={styles.button} onPress={fetchStatus}>
        <Text style={styles.buttonText}>Check Status</Text>
      </TouchableOpacity>

      <Text style={styles.status}>{status}</Text>

      <View style={styles.bar}>
        <View style={[styles.progress, { width: `${progress}%` }]} />
      </View>
      <Text style={styles.percent}>{progress}% Completed</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#22c55e', fontSize: 24, marginBottom: 20 },
  input: { width: 250, height: 40, borderColor: '#22c55e', borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, marginBottom: 10, color: 'white' },
  button: { backgroundColor: '#2563eb', padding: 10, borderRadius: 8, marginBottom: 20 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  status: { color: 'white', marginBottom: 10 },
  bar: { width: 250, height: 20, backgroundColor: '#1e293b', borderRadius: 10, overflow: 'hidden' },
  progress: { height: '100%', backgroundColor: '#22c55e' },
  percent: { color: '#94a3b8', marginTop: 10 },
});