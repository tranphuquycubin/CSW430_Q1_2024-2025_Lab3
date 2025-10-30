import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { Card } from 'react-native-paper';

export default function ProductSearch() {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  let filePath = 'https://dummyjson.com/products';

  const searchProduct = () => {
    if (value !== '') {
      filePath = 'https://dummyjson.com/products/search?q=' + encodeURIComponent(value);
    } else {
      filePath = 'https://dummyjson.com/products';
    }

    setLoading(true);
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        const products = d.products ?? d;
        setData(products || []);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setData([]);
      })
      .finally(() => setLoading(false));
  };

  const renderItem = ({ item }) => {
    const img = item.thumbnail || (item.images && item.images[0]);

    return (
      <Card style={styles.card}>
        {img ? <Card.Cover source={{ uri: img }} style={styles.cover} /> : null}
        <Card.Content>
          <Text style={styles.title}>Title: {item.title}</Text>
          <Text style={styles.desc}>Description: {item.description}</Text>
          <Text style={styles.price}>Price: {item.price}</Text>
          <Text style={styles.discount}>Discount: {item.discountPercentage} %</Text>
          <Text style={styles.meta}>Rating: {item.rating} stars</Text>
          <Text style={styles.meta}>Stock: {item.stock} units</Text>
          <Text style={styles.meta}>Brand: {item.brand}</Text>
          <Text style={styles.meta}>Category: {item.category}</Text>
        </Card.Content>

        {}
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search Products</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter product name"
        value={value}
        onChangeText={setValue}
        returnKeyType="search"
        onSubmitEditing={searchProduct}
      />

      <TouchableOpacity style={styles.searchBtn} onPress={searchProduct} >
        <Text style={styles.searchBtnText}>SEARCH</Text>
      </TouchableOpacity>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <View style={styles.center}>
              <Text>No products found</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 12 },
  header: { fontSize: 16, color: '#333', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 8,
  },
  searchBtn: {
    backgroundColor: '#2196F3',
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  searchBtnText: { color: '#fff', fontWeight: '600' },

  listContent: { paddingBottom: 24 },

  card: {
    marginBottom: 12,
    overflow: 'hidden',
  },
  cover: {
    height: 160,
  },
  title: { fontSize: 20, fontWeight: '600', marginTop: 8 },
  desc: { color: '#666', marginTop: 6, marginBottom: 6 },
  price: { fontSize: 16, fontWeight: '600', color: '#333' },
  discount: { color: 'green', marginTop: 4 },
  meta: { color: '#444', marginTop: 2 },

  actions: { paddingHorizontal: 8, paddingBottom: 8, justifyContent: 'flex-start' },
  actionBtn: { marginLeft: 8 },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
});
