import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Linking, TouchableOpacity, Alert } from 'react-native';
import api from '../services/api';

interface NewsItem {
  id: number;
  title: string;
  source?: string | null;
  link?: string | null;
  date: string;
}

export default function NewsScreen() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.get<NewsItem[]>('/news');
      setItems(res.data);
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text>Loading news...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => item.link && Linking.openURL(item.link)}>
            <Text style={styles.title}>{item.title}</Text>
            {!!item.source && <Text style={styles.source}>{item.source}</Text>}
            <Text style={styles.date}>{new Date(item.date).toLocaleString()}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<Text>No news available.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 12 },
  title: { fontSize: 16, fontWeight: '600' },
  source: { color: '#666', marginTop: 4 },
  date: { color: '#999', marginTop: 4, fontSize: 12 },
});
