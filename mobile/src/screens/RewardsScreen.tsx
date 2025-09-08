import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Button, Alert, ActivityIndicator } from 'react-native';
import api from '../services/api';

interface Reward {
  id: number;
  item: string;
  stock: number;
  cost_points: number;
}

export default function RewardsScreen({ route }: any) {
  const studentId: number | undefined = route?.params?.studentId;
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [redeemingId, setRedeemingId] = useState<number | null>(null);

  const load = async () => {
    try {
      const res = await api.get<Reward[]>('/rewards');
      setRewards(res.data);
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const redeem = async (rewardId: number) => {
    if (!studentId) {
      Alert.alert('Missing student', 'Student not synced yet. Go back to Dashboard first.');
      return;
    }
    try {
      setRedeemingId(rewardId);
      const res = await api.post('/rewards/redeem', { student_id: studentId, reward_id: rewardId });
      Alert.alert('Redeemed', `You redeemed: ${res.data.reward}. Remaining points: ${res.data.remaining_points}`);
      await load();
    } catch (e: any) {
      Alert.alert('Redeem failed', e?.response?.data?.error || e.message);
    } finally {
      setRedeemingId(null);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text>Loading rewards...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={rewards}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.item}>{item.item}</Text>
            <Text>Cost: {item.cost_points} pts</Text>
            <Text>Stock: {item.stock}</Text>
            <Button
              title={item.stock <= 0 ? 'Out of stock' : redeemingId === item.id ? 'Processing...' : 'Redeem'}
              onPress={() => redeem(item.id)}
              disabled={item.stock <= 0 || redeemingId === item.id}
            />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<Text>No rewards available.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 12 },
  item: { fontSize: 16, fontWeight: '600' },
});
