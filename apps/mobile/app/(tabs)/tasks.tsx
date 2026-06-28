import { ScrollView, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Task } from '@bricks/types';

const PRIORITY_COLOR: Record<string, string> = {
  low: '#64748b', medium: '#3b82f6', high: '#f59e0b', urgent: '#ef4444',
};

export default function TasksScreen() {
  const { data, isLoading } = useQuery<Task[]>({
    queryKey: ['tasks', 'my'],
    queryFn: async () => (await api.get('/tasks')).data.data,
  });

  const tasks = (data ?? []).filter((t) => t.status !== 'done' && t.status !== 'cancelled');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>My Tasks</Text>
      <Text style={styles.sub}>{tasks.length} open tasks</Text>

      {isLoading ? (
        <ActivityIndicator color="#3b82f6" style={{ marginTop: 40 }} />
      ) : tasks.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>All caught up! 🎉</Text>
        </View>
      ) : (
        tasks.map((task) => (
          <View key={task.id} style={styles.card}>
            <View style={[styles.dot, { backgroundColor: PRIORITY_COLOR[task.priority] }]} />
            <View style={styles.body}>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <View style={styles.meta}>
                <Text style={styles.status}>{task.status.replace('_', ' ')}</Text>
                {task.dueDate && (
                  <Text style={[styles.due, new Date(task.dueDate) < new Date() ? styles.overdue : {}]}>
                    {new Date(task.dueDate).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  </Text>
                )}
              </View>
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
  title: { fontSize: 22, fontWeight: '700', color: '#f8fafc', marginBottom: 4 },
  sub: { fontSize: 13, color: '#64748b', marginBottom: 20 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: '#64748b', fontSize: 14 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 4 },
  body: { flex: 1 },
  taskTitle: { fontSize: 14, fontWeight: '500', color: '#f8fafc', marginBottom: 6 },
  meta: { flexDirection: 'row', gap: 10 },
  status: { fontSize: 11, color: '#64748b', textTransform: 'capitalize' },
  due: { fontSize: 11, color: '#64748b' },
  overdue: { color: '#ef4444' },
});
