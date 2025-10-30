import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { Card, Button } from 'react-native-paper';

export default function ProductDetail() {
  const [data, setData] = useState([]);
  const filePath = 'https://dummyjson.com/products/2';
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setData(null);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text>Failed to load product</Text>
      </View>
    );
  }

  const imageUri = data.thumbnail || (data.images && data.images[0]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Product Detail</Text>

      <Card style={styles.card}>
        {imageUri ? <Card.Cover source={{ uri: imageUri }} style={styles.cover} /> : null}
        <Card.Content>
          <Text style={styles.title}>Title: {data.title}</Text>

          <Text style={styles.desc}>
            Description: {data.description}
          </Text>

          <Text style={styles.meta}>Price: ${data.price}</Text>
          <Text style={styles.discount}>Discount: {data.discountPercentage}%</Text>
          <Text style={styles.meta}>Rating: {data.rating} stars</Text>
          <Text style={styles.meta}>Stock: {data.stock} units</Text>
          <Text style={styles.meta}>Brand: {data.brand}</Text>
          <Text style={styles.meta}>Category: {data.category}</Text>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button mode="contained" onPress={() => {}} style={styles.actionBtn}>
            Delete
          </Button>

          <Button mode="contained" onPress={() => {}} style={[styles.actionBtn, styles.cancelBtn]}>
            Cancel
          </Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingBottom: 24,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 16,
    paddingTop: 8,
    paddingBottom: 6,
    paddingLeft: 4,
    color: '#333',
  },
  card: {
    margin: 6,
    overflow: 'hidden',
  },
  cover: {
    height: 180,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 8,
  },
  desc: {
    color: '#444',
    marginTop: 6,
    marginBottom: 6,
  },
  meta: {
    color: '#333',
    marginTop: 4,
  },
  discount: {
    color: 'green',
    marginTop: 6,
  },
  actions: {
    justifyContent: 'flex-end',
    padding: 12,
  },
  actionBtn: {
    marginRight: 8,
    backgroundColor: '#7b52c5', // purple similar to screenshot
  },
  cancelBtn: {
    backgroundColor: '#7b52c5',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
});
