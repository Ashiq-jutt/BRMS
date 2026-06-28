import { ScrollView, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '@/store';
import { api } from '@/lib/api';

type OverviewData = { activeProjects: number; totalTasks: number; activeMembers: number; openTasks: number };

const STAT_CARDS = (d: OverviewData) => [
  { label: 'Active Projects', value: d.activeProjects, color: '#3b82f6' },
  { label: 'Total Tasks', value: d.totalTasks, color: '#10b981' },
  { label: 'Team Members', value: d.activeMembers, color: '#8b5cf6' },
  { label: 'Open Tasks', value: d.openTasks, color: '#f59e0b' },
];

export default function DashboardScreen() {
  const user = useAppSelector((s) => s.auth.user);

  const { data, isLoading } = useQuery<OverviewData>({
    queryKey: ['analytics', 'overview'],
    queryFn: async () => (await api.get('/analytics/overview')).data.data,
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Good morning, {user?.name?.split(' ')[0]} 👋</Text>
      <Text style={styles.sub}>Here's your workspace overview</Text>

      {isLoading ? (
        <ActivityIndicator color="#3b82f6" style={{ marginTop: 32 }} />
      ) : data ? (
        <View style={styles.grid}>
          {STAT_CARDS(data).map(({ label, value, color }) => (
            <View key={label} style={[styles.card, { borderLeftColor: color }]}>
              <Text style={[styles.cardValue, { color }]}>{value}</Text>
              <Text style={styles.cardLabel}>{label}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {[
          'Task "API Integration" completed',
          'New sprint "Q3 Sprint 2" started',
          'Invoice #INV-042 sent to client',
          '3 leave requests pending approval',
        ].map((item, i) => (
          <View key={i} style={styles.activityItem}>
            <View style={styles.activityDot} />
            <Text style={styles.activityText}>{item}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  content: { padding: 20, paddingBottom: 40 },
  greeting: { fontSize: 22, fontWeight: '700', color: '#f8fafc', marginBottom: 4 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 28 },
  card: {
    backgroundColor: '#1e293b', borderRadius: 12, padding: 16, width: '47%',
    borderLeftWidth: 3,
  },
  cardValue: { fontSize: 28, fontWeight: '800', marginBottom: 4 },
  cardLabel: { fontSize: 12, color: '#64748b' },
  section: { backgroundColor: '#1e293b', borderRadius: 16, padding: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#f8fafc', marginBottom: 16 },
  activityItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 12 },
  activityDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#3b82f6', marginTop: 5 },
  activityText: { fontSize: 13, color: '#94a3b8', flex: 1 },
});
