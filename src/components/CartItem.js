import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../store/cartSlice';

export default function CartItem({ item }) {
  const d = useDispatch();
  return (
    <View style={st.container}>
      <Image source={{ uri: item.image }} style={st.image} resizeMode="contain" />
      <View style={st.details}>
        <Text style={st.title} numberOfLines={2}>{item.title}</Text>
        <Text style={st.price}>${item.price.toFixed(2)} each</Text>
        <View style={st.row}>
          <TouchableOpacity style={st.circle} onPress={() => d(decreaseQuantity(item.id))}><Text style={st.sign}>-</Text></TouchableOpacity>
          <Text style={st.qty}>{item.quantity}</Text>
          <TouchableOpacity style={st.circle} onPress={() => d(increaseQuantity(item.id))}><Text style={st.sign}>+</Text></TouchableOpacity>
          <Text style={st.sub}>${(item.price * item.quantity).toFixed(2)}</Text>
        </View>
        <TouchableOpacity onPress={() => d(removeFromCart(item.id))}><Text style={st.remove}>Remove</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  container: { backgroundColor: 'white', borderRadius: 8, margin: 8, padding: 12, flexDirection: 'row', elevation: 3 },
  image: { width: 80, height: 80 },
  details: { flex: 1, marginLeft: 12 },
  title: { fontSize: 14, fontWeight: '600', color: '#333' },
  price: { fontSize: 12, color: '#666', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center' },
  circle: { backgroundColor: '#3498db', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  sign: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  qty: { marginHorizontal: 10, fontSize: 16, fontWeight: '600' },
  sub: { marginLeft: 'auto', fontSize: 16, fontWeight: 'bold', color: '#2ecc71' },
  remove: { color: '#e74c3c', fontSize: 12, fontWeight: '600', marginTop: 6 },
});
