import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image, Alert } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { addComplaint, getUserComplaints } from '../store';
import * as ImagePicker from 'expo-image-picker';

const complaintOptions = [
  "🚛 Waste not collected",
  "♻️ Mixed waste detected",
  "⚠️ Medical waste issue",
  "☣️ Hazardous waste not tracked",
  "📍 Dumping status not updated",
  "⏱️ Late pickup",
];

export default function Complaint() {
  const [selected, setSelected] = useState("");
  const [manualText, setManualText] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [data, setData] = useState(getUserComplaints());

  // Refresh complaints whenever screen is focused
  useFocusEffect(
    useCallback(() => {
      setData([...getUserComplaints()]);
    }, [])
  );

  // Pick image from gallery
  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "You need to allow access to your photos to upload an image.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  // Take photo using camera
  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "You need to allow camera access to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  const submitComplaint = () => {
    const finalText = selected || manualText;

    if (!finalText && !image) {
      Alert.alert("Incomplete", "Please select a complaint or upload an image.");
      return;
    }

    addComplaint({
      text: finalText || "Photo Evidence Attached",
      image: image,
    });

    setSelected("");
    setManualText("");
    setImage(null);
    setData([...getUserComplaints()]); // Refresh after submission
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Raise Complaint</Text>
        <Text style={styles.subtitle}>Select an issue or describe it below</Text>
      </View>

      {/* Predefined Options */}
      <View style={styles.chipsContainer}>
        {complaintOptions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.chip, selected === item && styles.selectedChip]}
            onPress={() => setSelected(item)}
          >
            <Text style={[styles.chipText, selected === item && styles.selectedChipText]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Manual Input */}
      <TextInput
        style={styles.input}
        placeholder="Or write your complaint..."
        placeholderTextColor="#64748B"
        value={manualText}
        onChangeText={setManualText}
        multiline
      />

      {/* Image Upload Buttons */}
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24 }}>
        <TouchableOpacity style={styles.upload} onPress={pickImage}>
          <Text style={styles.uploadText}>📸 Upload from Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.upload} onPress={takePhoto}>
          <Text style={styles.uploadText}>📷 Take Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Image Preview */}
      {image && <Image source={{ uri: image }} style={styles.preview} />}

      {/* Submit */}
      <TouchableOpacity style={styles.button} onPress={submitComplaint}>
        <Text style={styles.buttonText}>Submit Complaint</Text>
      </TouchableOpacity>

      {/* Display Complaints */}
      {data.length > 0 && <Text style={styles.subTitle}>📋 Your Recent Complaints</Text>}

      {data.map((item) => (
        <View key={item.id} style={styles.resultCard}>
          <View style={styles.resultInfo}>
            <Text style={styles.resultText}>{item.text}</Text>
            <View
              style={[
                styles.badge,
                item.status === "Resolved" ? styles.badgeResolved : styles.badgePending,
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  item.status === "Resolved" ? styles.badgeTextResolved : styles.badgeTextPending,
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>

          {item.image && <Image source={{ uri: item.image }} style={styles.previewSmall} />}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  header: { marginBottom: 24 },
  title: { color: '#F8FAFC', fontSize: 32, fontWeight: '800', letterSpacing: 0.5 },
  subtitle: { color: '#94A3B8', fontSize: 15, marginTop: 6 },
  chipsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  chip: { backgroundColor: '#151C2C', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#1E293B' },
  selectedChip: { borderColor: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.1)' },
  chipText: { color: '#E2E8F0', fontSize: 14, fontWeight: '500' },
  selectedChipText: { color: '#10B981', fontWeight: '700' },
  input: { backgroundColor: '#151C2C', borderWidth: 1, borderColor: '#1E293B', padding: 16, color: '#F8FAFC', borderRadius: 16, fontSize: 16, minHeight: 120, textAlignVertical: 'top', marginBottom: 16 },
  upload: { flex: 1, backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(16, 185, 129, 0.3)', alignItems: 'center' },
  uploadText: { color: '#10B981', fontWeight: '600', fontSize: 16 },
  preview: { width: '100%', height: 200, borderRadius: 16, borderWidth: 1, borderColor: '#1E293B', marginBottom: 24 },
  button: { backgroundColor: '#10B981', padding: 18, borderRadius: 16, shadowColor: '#10B981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  buttonText: { textAlign: 'center', color: '#0B0F19', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
  subTitle: { color: '#F8FAFC', fontSize: 20, fontWeight: '700', marginTop: 40, marginBottom: 16 },
  resultCard: { flexDirection: 'row', backgroundColor: '#151C2C', padding: 16, marginBottom: 12, borderRadius: 16, borderWidth: 1, borderColor: '#1E293B', alignItems: 'center', justifyContent: 'space-between' },
  resultInfo: { flex: 1, paddingRight: 16 },
  resultText: { color: '#F8FAFC', fontSize: 15, fontWeight: '500', marginBottom: 8, lineHeight: 22 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgePending: { backgroundColor: 'rgba(245, 158, 11, 0.15)' },
  badgeResolved: { backgroundColor: 'rgba(16, 185, 129, 0.15)' },
  badgeText: { fontSize: 12, fontWeight: '700' },
  badgeTextPending: { color: '#F59E0B' },
  badgeTextResolved: { color: '#10B981' },
  previewSmall: { width: 64, height: 64, borderRadius: 12, borderWidth: 1, borderColor: '#1E293B' },
});