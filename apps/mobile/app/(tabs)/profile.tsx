import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { api } from '@/lib/api';

export default function ProfileScreen() {
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive', onPress: async () => {
          try { await api.post('/auth/logout'); } catch { /* silent */ }
          dispatch(logout());
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0)}</Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{user?.role?.replace('_', ' ')}</Text>
        </View>
      </View>

      <View style={styles.section}>
        {[
          { label: 'Organization', value: user?.organizationId?.slice(0, 12) + '…' },
          { label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—' },
        ].map(({ label, value }) => (
          <View key={label} style={styles.row}>
            <Text style={styles.rowLabel}>{label}</Text>
            <Text style={styles.rowValue}>{value}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 20 },
  profileCard: { backgroundColor: '#1e293b', borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 20 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#2563eb33', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: '800', color: '#3b82f6' },
  name: { fontSize: 18, fontWeight: '700', color: '#f8fafc', marginBottom: 4 },
  email: { fontSize: 13, color: '#94a3b8', marginBottom: 12 },
  badge: { backgroundColor: '#2563eb22', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 12, color: '#60a5fa', fontWeight: '600', textTransform: 'capitalize' },
  section: { backgroundColor: '#1e293b', borderRadius: 16, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 14, borderBottomWidth: 1, borderBottomColor: '#334155' },
  rowLabel: { fontSize: 13, color: '#94a3b8' },
  rowValue: { fontSize: 13, color: '#f8fafc', fontWeight: '500' },
  logoutBtn: { backgroundColor: '#ef444422', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#ef444444' },
  logoutText: { color: '#ef4444', fontWeight: '600', fontSize: 14 },
});
