import { ScrollView, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Lead } from '@bricks/types';

export default function CRMScreen() {
  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ['crm', 'leads'],
    queryFn: async () => (await api.get('/crm/leads')).data.data,
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>CRM</Text>
      <Text style={styles.sub}>Leads & pipeline</Text>

      {isLoading ? (
        <ActivityIndicator color="#3b82f6" style={{ marginTop: 40 }} />
      ) : (
        (leads ?? []).map((lead) => (
          <View key={lead.id} style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{lead.name.charAt(0)}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{lead.name}</Text>
              <Text style={styles.detail}>{lead.email} {lead.company ? `· ${lead.company}` : ''}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: '#3b82f622' }]}>
              <Text style={[styles.badgeText, { color: '#3b82f6' }]} numberOfLines={1}>{lead.status}</Text>
            </View>
          </View>
        ))
      )}

      {leads?.length === 0 && !isLoading && (
        <View style={styles.empty}><Text style={styles.emptyText}>No leads yet</Text></View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '700', color: '#f8fafc', marginBottom: 4 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#2563eb33', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#3b82f6', fontWeight: '700', fontSize: 14 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', color: '#f8fafc', marginBottom: 2 },
  detail: { fontSize: 11, color: '#64748b' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 10, fontWeight: '600', textTransform: 'capitalize' },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: '#64748b', fontSize: 14 },
});
