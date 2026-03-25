// app/auth/SignIn.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { USERS } from './users';
import { setCurrentUserRole } from './role'; // ✅ import function from role.ts

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    // Find matching user
    const user = USERS.find(u => u.email === email && u.password === password);

    if (!user) {
      Alert.alert('Login Failed', 'Invalid credentials');
      return;
    }

    // Save role in memory
    setCurrentUserRole(user.role as 'user' | 'admin');

    // Navigate based on role
    if (user.role === 'admin') {
      router.replace('/admin'); // Admin panel
    } else {
      router.replace('/'); // HomeScreen
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <Button title="Sign In" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#0B0F19' },
  input: {
    borderWidth: 1,
    borderColor: '#64748B',
    marginBottom: 12,
    padding: 10,
    borderRadius: 8,
    color: '#F8FAFC',
    backgroundColor: '#151C2C',
  },
});