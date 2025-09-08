import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator, Image, ScrollView } from 'react-native';
import api from '../services/api';

export default function PlantRecognitionScreen({ route }: any) {
  const studentId: number | undefined = route?.params?.studentId;
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const analyze = async () => {
    if (!imageUrl) return Alert.alert('Enter image URL');
    try {
      setLoading(true);
      const res = await api.post('/plant/analyze', {
        image_url: imageUrl,
        student_id: studentId,
      });
      setResult(res.data);
    } catch (e: any) {
      Alert.alert('Analyze failed', e?.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Plant Recognition</Text>
      <TextInput
        placeholder="Paste image URL (MVP)"
        style={styles.input}
        value={imageUrl}
        onChangeText={setImageUrl}
        autoCapitalize="none"
      />
      <Button title={loading ? 'Analyzing...' : 'Analyze'} onPress={analyze} disabled={loading} />

      {loading && (
        <View style={styles.center}> 
          <ActivityIndicator />
        </View>
      )}

      {imageUrl ? (
        <View style={{ marginTop: 16 }}>
          <Image source={{ uri: imageUrl }} style={{ width: '100%', height: 200, borderRadius: 8 }} />
        </View>
      ) : null}

      {result && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Result</Text>
          <Text>Species: {result.species}</Text>
          <Text>Yield: {result.yield}</Text>
          <Text>CO₂ absorption: {result.co2_absorption}</Text>
          <Text>O₂ release: {result.o2_release}</Text>
          <Text>CO₂ class: {result.co2_class}</Text>
          {result.awarded_points != null && (
            <Text style={{ marginTop: 8, fontWeight: '600' }}>Awarded points: {result.awarded_points}</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  center: { marginTop: 12, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 12 },
  card: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#eee', marginTop: 16 },
  cardTitle: { fontWeight: '600', marginBottom: 6 },
});
