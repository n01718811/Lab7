import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectIsInCart, selectItemQuantity } from '../store/cartSlice';

export default function ProductCard({ product }) {
  const d = useDispatch();
  const isInCart = useSelector(s => selectIsInCart(s, product.id));
  const qty = useSelector(s => selectItemQuantity(s, product.id));

  return (
    <View style={st.card}>
      <Image source={{ uri: product.image }} style={st.image} resizeMode="contain" />
      <View style={st.details}>
        <Text style={st.title} numberOfLines={2}>{product.title}</Text>
        <Text style={st.category}>{product.category}</Text>
        <Text style={st.price}>${product.price.toFixed(2)}</Text>
        <TouchableOpacity
          style={[st.btn, isInCart && st.btnInCart]}
          onPress={() => d(addToCart(product))}
        >
          <Text style={st.btnTxt}>{isInCart ? `In Cart (${qty})` : 'Add to Cart'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 8, margin: 8, padding: 12, flexDirection: 'row', elevation: 3 },
  image: { width: 80, height: 80 },
  details: { flex: 1, marginLeft: 12 },
  title: { fontSize: 14, fontWeight: '600', color: '#333' },
  category: { fontSize: 12, color: '#666', marginVertical: 2 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#2ecc71', marginBottom: 4 },
  btn: { backgroundColor: '#3498db', padding: 8, borderRadius: 4, alignItems: 'center' },
  btnInCart: { backgroundColor: '#2ecc71' },
  btnTxt: { color: 'white', fontSize: 12, fontWeight: '600' },
});
