import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';

export default function ProductAdd() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Please enter title');
      return;
    }

    let imagesPayload = images;
    if (typeof images === 'string' && images.trim().length > 0) {
      const parts = images.split(',').map((s) => s.trim()).filter(Boolean);
      imagesPayload = parts.length > 0 ? parts : images;
    }

    const bodyObj = {
      title: title,
      description: description,
      price: price,
      discountPercentage: discountPercentage,
      rating: rating,
      stock: stock,
      brand: brand,
      category: category,
      images: imagesPayload,
    };

    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyObj),
    })
      .then((res) => res.json())
      .then((json) => {
        console.log('Response:', json);
        Alert.alert('Add successful');

        setTitle('');
        setDescription('');
        setPrice('');
        setDiscountPercentage('');
        setRating('');
        setStock('');
        setBrand('');
        setCategory('');
        setImages('');
      })
      .catch((err) => {
        console.error('Error adding product:', err);
        Alert.alert('Error', 'Failed to add product');
      });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container} >
        <Text style={styles.header}>Add a Product</Text>

        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter title"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.multi]}
          placeholder="Enter description"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Discount Percentage</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter discount percentage"
          value={discountPercentage}
          onChangeText={setDiscountPercentage}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Rating</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter rating"
          value={rating}
          onChangeText={setRating}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Stock</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter stock"
          value={stock}
          onChangeText={setStock}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Brand</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter brand"
          value={brand}
          onChangeText={setBrand}
        />

        <Text style={styles.label}>Category</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter category"
          value={category}
          onChangeText={setCategory}
        />

        <Text style={styles.label}>Images</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter images URL(s), comma separated"
          value={images}
          onChangeText={setImages}
        />

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} >
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create
  ? StyleSheet.create({
      container: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 24,
        backgroundColor: '#fff',
      },
      header: {
        color: '#2d2d2d',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 12,
      },
      label: {
        fontWeight: '600',
        marginTop: 8,
        marginBottom: 6,
        color: '#333',
      },
      input: {
        borderWidth: 0,
        borderBottomWidth: 1,
        borderColor: '#e5b6b6ff',
        paddingVertical: 8,
        paddingHorizontal: 6,
        fontSize: 14,
        backgroundColor: 'transparent',
      },
      multi: {
        minHeight: 60,
        textAlignVertical: 'top',
      },
      submitBtn: {
        marginTop: 20,
        backgroundColor: '#2196F3',
        height: 44,
        borderRadius: 2,
        justifyContent: 'center',
        alignItems: 'center',
      },
      submitText: {
        color: '#fff',
        fontWeight: '700',
      },
    })
  : {};
