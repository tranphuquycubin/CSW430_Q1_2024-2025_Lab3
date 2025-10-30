import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const filePath = 'https://dummyjson.com/products/';

export default function Products() {
  const [data, setData] = useState([]);
  const [, setLoading] = useState(true);

  useEffect(() => {
    fetch(filePath)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(d => {
        setData(d.products);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      })
      .finally(() => setLoading(false));
  }, []);

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: item.thumbnail || (item.images && item.images[0]) }}
          style={styles.thumb}
          resizeMode="cover"
        />
        <View style={styles.info}>
          <Text style={styles.title}>Title: {item.title}</Text>
          <Text style={styles.desc} numberOfLines={3}>
            Description:{item.description}
          </Text>
          <Text style={styles.price}>Price:{item.price}</Text>
          <Text style={styles.discount}>
            Discount:{item.discountPercentage} off
          </Text>
          <Text style={styles.meta}>Rating: {item.rating}</Text>
          <Text style={styles.meta}>Stock: {item.stock}</Text>
          <Text style={styles.meta}>Brand: {item.brand}</Text>
          <Text style={styles.meta}>Category: {item.category}</Text>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionText}>DETAIL</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionText}>ADD</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionBtn, styles.deleteBtn]}>
              <Text style={styles.actionText}>DELETE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product list</Text>

      <FlatList
        data={data}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  header: { fontSize: 28, fontWeight: '700', marginBottom: 12, color: '#444' },
  listContent: { paddingBottom: 20 },

  card: {
    flexDirection: 'row',
    backgroundColor: '#f6f6f6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    elevation: 2,
  },

  thumb: {
    width: 80,
    height: 80,
    borderRadius: 6,
    marginRight: 12,
    backgroundColor: '#ddd',
  },

  info: { flex: 1 },

  title: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 4 },
  desc: { fontSize: 12, color: '#666', marginBottom: 6 },

  price: { fontSize: 13, color: '#333' },
  discount: { fontSize: 13, color: 'green', marginBottom: 4 },

  meta: { fontSize: 12, color: '#444' },

  actions: { flexDirection: 'row', marginTop: 8 },

  actionBtn: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 4,
  },
  deleteBtn: {
    backgroundColor: '#2196F3',
  },
  actionText: { color: '#fff', fontWeight: '700' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
