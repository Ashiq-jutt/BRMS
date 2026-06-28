import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppDispatch } from '@/store';
import { setAuth } from '@/store/slices/authSlice';
import { api } from '@/lib/api';

export default function RegisterScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({ name: '', email: '', password: '', organizationName: '' });
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form) => (val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      dispatch(setAuth({ user: res.data.data.user, tokens: res.data.data.tokens }));
      router.replace('/(tabs)');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Registration failed';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#0f172a', '#1e3a8a', '#0f172a']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.logo}>Bricks</Text>
          <Text style={styles.subtitle}>Create your workspace</Text>

          {([['organizationName', 'Workspace name', false], ['name', 'Your name', false], ['email', 'Work email', false], ['password', 'Password (min 8 chars)', true]] as const).map(
            ([key, placeholder, secure]) => (
              <TextInput
                key={key}
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor="#94a3b8"
                value={form[key]}
                onChangeText={set(key)}
                secureTextEntry={secure}
                autoCapitalize={key === 'email' ? 'none' : 'words'}
                keyboardType={key === 'email' ? 'email-address' : 'default'}
              />
            ),
          )}

          <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Workspace</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.link}>Already have an account? Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#1e293b', borderRadius: 20, padding: 28, borderWidth: 1, borderColor: '#334155' },
  logo: { fontSize: 28, fontWeight: '700', color: '#fff', textAlign: 'center', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#94a3b8', textAlign: 'center', marginBottom: 24 },
  input: {
    backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#334155', borderRadius: 10,
    padding: 12, color: '#f8fafc', fontSize: 14, marginBottom: 12,
  },
  button: { backgroundColor: '#2563eb', borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 4 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  link: { color: '#60a5fa', textAlign: 'center', fontSize: 13, marginTop: 16 },
});
