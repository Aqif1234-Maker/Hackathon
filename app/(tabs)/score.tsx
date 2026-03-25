import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function Score() {
  // 🔹 Simulated ward-wise scores
  const wardScores = [
    { ward: 1, score: 65 },
    { ward: 2, score: 72 },
    { ward: 3, score: 55 },
    { ward: 4, score: 80 },
    { ward: 5, score: 78 }, // This is "Your Ward"
    { ward: 6, score: 60 },
  ];

  const yourWard = 5; // Highlight this

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Waste Credit Scores</Text>

      <FlatList
        data={wardScores}
        keyExtractor={(item) => item.ward.toString()}
        renderItem={({ item }) => {
          const isYourWard = item.ward === yourWard;
          return (
            <View style={[styles.wardRow, isYourWard && styles.yourWard]}>
              <Text style={styles.wardText}>
                Ward {item.ward} {isYourWard ? '(Your Ward)' : ''}
              </Text>
              <Text style={styles.scoreText}>{item.score}/100</Text>
            </View>
          );
        }}
        style={{ width: '100%' }}
        contentContainerStyle={{ paddingHorizontal: 24 }}
      />

      <Text style={styles.desc}>
        Good waste segregation 👍 Keep improving!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  title: {
    color: '#22c55e',
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  wardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#151C2C',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  yourWard: {
    borderColor: '#EF4444',
    backgroundColor: '#1F2937',
  },
  wardText: {
    color: '#E2E8F0',
    fontSize: 16,
    fontWeight: '600',
  },
  scoreText: {
    color: '#22c55e',
    fontSize: 16,
    fontWeight: 'bold',
  },
  desc: {
    color: '#94a3b8',
    marginTop: 20,
    fontSize: 14,
    textAlign: 'center',
  },
});