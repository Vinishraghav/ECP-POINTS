import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

interface Student {
  id: number;
  name?: string | null;
  email?: string | null;
  points: number;
}

interface Summary {
  actions_count: number;
  co2_saved_estimate: number;
  o2_produced_estimate: number;
}

export default function DashboardScreen({ navigation }: any) {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState<Student | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        // 1) Ensure student exists on backend
        const syncRes = await api.post('/students/sync', {
          firebase_uid: user?.uid,
          email: user?.email,
          name: user?.displayName || user?.email?.split('@')[0],
        });
        if (!mounted) return;
        const st: Student = syncRes.data;
        setStudent(st);

        // 2) Fetch summary
        const sumRes = await api.get(`/students/${st.id}/summary`);
        if (!mounted) return;
        setSummary(sumRes.data.summary);
      } catch (e: any) {
        console.error(e);
        Alert.alert('Error', e?.response?.data?.error || e.message);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [user?.uid]);

  if (loading) {
    return (
      <View style={styles.center}> 
        <ActivityIndicator />
        <Text>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome{student?.name ? `, ${student.name}` : ''}</Text>
      <Text style={styles.points}>EcoPoints: {student?.points ?? 0}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Impact</Text>
        <Text>Actions: {summary?.actions_count ?? 0}</Text>
        <Text>CO₂ saved (est): {summary?.co2_saved_estimate?.toFixed?.(2) ?? '0.00'}</Text>
        <Text>O₂ produced (est): {summary?.o2_produced_estimate?.toFixed?.(2) ?? '0.00'}</Text>
      </View>

      <View style={styles.buttons}>
        <Button title="Rewards Store" onPress={() => navigation.navigate('Rewards', { studentId: student?.id })} />
        <View style={{ height: 10 }} />
        <Button title="Plant Recognition" onPress={() => navigation.navigate('PlantRecognition', { studentId: student?.id })} />
        <View style={{ height: 10 }} />
        <Button title="News Feed" onPress={() => navigation.navigate('News')} />
      </View>

      <View style={{ flex: 1 }} />
      <Button color="#c00" title="Logout" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
  points: { fontSize: 18, marginBottom: 16 },
  card: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#eee', marginBottom: 16 },
  cardTitle: { fontWeight: '600', marginBottom: 6 },
  buttons: { marginTop: 8 },
});
