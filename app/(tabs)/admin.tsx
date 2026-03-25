import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useState } from 'react';
import { getComplaints, resolveComplaint } from '../store';

export default function Admin() {
  const [data, setData] = useState(getComplaints());

  const refresh = () => {
    setData([...getComplaints()]);
  };

  const handleResolve = (id: number) => {
    resolveComplaint(id);
    refresh();
  };

  const getStatusStyle = (status: string) => {
    return status === "Resolved" ? styles.resolved : styles.pending;
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🛠 Support System</Text>

      {data.length === 0 && (
        <Text style={styles.empty}>No complaints yet</Text>
      )}

      {data.map((item) => (
        <View key={item.id} style={styles.card}>

          {/* Header Row */}
          <View style={styles.row}>
            <Text style={styles.text}>{item.text}</Text>
            <View style={[styles.badge, getStatusStyle(item.status)]}>
              <Text style={styles.badgeText}>{item.status}</Text>
            </View>
          </View>

          {/* Image */}
          {item.image && (
            <Image source={{ uri: item.image }} style={styles.image} />
          )}

          {/* Resolve Button */}
          {item.status !== "Resolved" && (
            <TouchableOpacity
              style={styles.button}
              onPress={() => handleResolve(item.id)}
            >
              <Text style={styles.buttonText}>✔ Resolve</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Refresh */}
      <TouchableOpacity style={styles.refresh} onPress={refresh}>
        <Text style={styles.refreshText}>🔄 Refresh</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 16,
  },

  title: {
    fontSize: 26,
    color: '#22c55e',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  empty: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 50,
  },

  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    padding: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  text: {
    color: 'white',
    fontSize: 16,
    flex: 1,
    marginRight: 10,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  pending: {
    backgroundColor: '#f59e0b',
  },

  resolved: {
    backgroundColor: '#22c55e',
  },

  badgeText: {
    color: '#020617',
    fontWeight: 'bold',
    fontSize: 12,
  },

  image: {
    width: '100%',
    height: 180,
    marginTop: 12,
    borderRadius: 12,
  },

  button: {
    backgroundColor: '#22c55e',
    padding: 10,
    marginTop: 12,
    borderRadius: 12,
  },

  buttonText: {
    textAlign: 'center',
    color: '#020617',
    fontWeight: 'bold',
  },

  refresh: {
    marginTop: 10,
    padding: 12,
    backgroundColor: '#334155',
    borderRadius: 12,
  },

  refreshText: {
    textAlign: 'center',
    color: 'white',
  },
});