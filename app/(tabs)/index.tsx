import { Text, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.title}>Eco Citizen</Text>
        </View>
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color="#10B981" />
        </View>
      </View>

      <View style={styles.heroCard}>
        <Ionicons name="leaf" size={40} color="#10B981" />
        <Text style={styles.heroTitle}>Smart Waste Tracker</Text>
        <Text style={styles.heroSubtitle}>Track • Score • Report</Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.grid}>
        <TouchableOpacity style={styles.card} onPress={() => router.push('/track')}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
            <Ionicons name="location" size={28} color="#3B82F6" />
          </View>
          <Text style={styles.cardText}>Track Garbage</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/score')}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
            <Ionicons name="speedometer" size={28} color="#10B981" />
          </View>
          <Text style={styles.cardText}>Waste Score</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/complaint')}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
            <Ionicons name="warning" size={28} color="#F59E0B" />
          </View>
          <Text style={styles.cardText}>Raise Complaint</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/admin')}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
            <Ionicons name="shield-checkmark" size={28} color="#8B5CF6" />
          </View>
          <Text style={styles.cardText}>Support System</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/daily-progress')}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
            <Ionicons name="bar-chart" size={28} color="#EF4444" />
          </View>
          <Text style={styles.cardText}>Daily Progress</Text>
        </TouchableOpacity>

        {/* 🔹 New Live Truck Location Button */}
        <TouchableOpacity style={styles.card} onPress={() => router.push('/live-map')}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
            <Ionicons name="car" size={28} color="#3B82F6" />
          </View>
          <Text style={styles.cardText}>Live Truck Location</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19' },
  content: { padding: 24, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  greeting: { color: '#94A3B8', fontSize: 16, fontWeight: '500' },
  title: { fontSize: 28, color: '#F8FAFC', fontWeight: '800', marginTop: 4 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(16, 185, 129, 0.15)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(16, 185, 129, 0.3)' },
  heroCard: { backgroundColor: '#151C2C', padding: 24, borderRadius: 24, alignItems: 'center', marginBottom: 32, borderWidth: 1, borderColor: '#1E293B', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 8 },
  heroTitle: { fontSize: 22, color: '#F8FAFC', fontWeight: 'bold', marginTop: 16 },
  heroSubtitle: { color: '#94A3B8', marginTop: 8, fontSize: 14, fontWeight: '500', letterSpacing: 1 },
  sectionTitle: { fontSize: 18, color: '#F8FAFC', fontWeight: '700', marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { backgroundColor: '#151C2C', width: '47%', padding: 20, borderRadius: 20, marginBottom: 16, alignItems: 'center', borderWidth: 1, borderColor: '#1E293B' },
  iconBox: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  cardText: { color: '#E2E8F0', fontSize: 14, fontWeight: '600', textAlign: 'center' },
});