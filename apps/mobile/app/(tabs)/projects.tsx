import { ScrollView, View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Project } from '@bricks/types';

const STATUS_COLOR: Record<string, string> = {
  planning: '#64748b', active: '#10b981', on_hold: '#f59e0b', completed: '#3b82f6', cancelled: '#ef4444',
};

export default function ProjectsScreen() {
  const { data, isLoading } = useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: async () => (await api.get('/projects')).data.data,
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Projects</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator color="#3b82f6" style={{ marginTop: 40 }} />
      ) : (data ?? []).length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No projects yet</Text>
        </View>
      ) : (
        (data ?? []).map((p) => (
          <View key={p.id} style={styles.card}>
            <View style={[styles.colorBar, { backgroundColor: p.color || '#3b82f6' }]} />
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardName}>{p.name}</Text>
                <View style={[styles.badge, { backgroundColor: STATUS_COLOR[p.status] + '22' }]}>
                  <Text style={[styles.badgeText, { color: STATUS_COLOR[p.status] }]}>
                    {p.status.replace('_', ' ')}
                  </Text>
                </View>
              </View>
              {p.description ? <Text style={styles.cardDesc} numberOfLines={2}>{p.description}</Text> : null}
              <Text style={styles.cardMeta}>
                {p.priority} priority{p.dueDate ? ` · Due ${new Date(p.dueDate).toLocaleDateString()}` : ''}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  content: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#f8fafc' },
  addBtn: { backgroundColor: '#2563eb', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  addBtnText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: '#64748b', fontSize: 14 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, marginBottom: 12, flexDirection: 'row', overflow: 'hidden' },
  colorBar: { width: 4 },
  cardBody: { flex: 1, padding: 14 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  cardName: { fontSize: 14, fontWeight: '600', color: '#f8fafc', flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20, marginLeft: 8 },
  badgeText: { fontSize: 10, fontWeight: '600', textTransform: 'capitalize' },
  cardDesc: { fontSize: 12, color: '#94a3b8', marginBottom: 6 },
  cardMeta: { fontSize: 11, color: '#64748b', textTransform: 'capitalize' },
});
