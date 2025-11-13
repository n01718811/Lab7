import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartTotalAmount, selectIsCartEmpty, clearCart } from '../store/cartSlice';
import CartItem from '../components/CartItem';

export default function CartScreen({ navigation }) {
  const d = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotalAmount);
  const empty = useSelector(selectIsCartEmpty);

  if (empty)
    return (
      <View style={st.center}>
        <Text style={st.txt}>Your cart is empty</Text>
        <TouchableOpacity style={st.shop} onPress={() => navigation.goBack()}>
          <Text style={st.shopTxt}>Start Shopping</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <View style={st.container}>
      <View style={st.header}>
        <Text style={st.headerTitle}>Shopping Cart</Text>
        <TouchableOpacity onPress={() => d(clearCart())}><Text style={st.clear}>Clear All</Text></TouchableOpacity>
      </View>
      <FlatList data={items} keyExtractor={(i) => i.id.toString()} renderItem={({ item }) => <CartItem item={item} />} />
      <View style={st.footer}>
        <View style={st.totalRow}>
          <Text style={st.label}>Total:</Text>
          <Text style={st.amount}>${total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={st.checkout} onPress={() => alert('Checkout not implemented')}>
          <Text style={st.chkTxt}>Proceed to Checkout</Text>
        </TouchableOpacity>
        <TouchableOpacity style={st.continue} onPress={() => navigation.goBack()}>
          <Text style={st.contTxt}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  txt: { fontSize: 18, color: '#666', marginBottom: 16 },
  shop: { backgroundColor: '#3498db', padding: 12, borderRadius: 4 },
  shopTxt: { color: 'white', fontWeight: '600' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: 'white' },
  headerTitle: { fontSize: 22, fontWeight: 'bold' },
  clear: { color: '#e74c3c', fontWeight: '600' },
  footer: { backgroundColor: 'white', padding: 16 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { fontSize: 18, fontWeight: '600' },
  amount: { fontSize: 22, fontWeight: 'bold', color: '#2ecc71' },
  checkout: { backgroundColor: '#2ecc71', padding: 14, borderRadius: 4, alignItems: 'center', marginBottom: 8 },
  chkTxt: { color: 'white', fontWeight: 'bold' },
  continue: { backgroundColor: '#3498db', padding: 14, borderRadius: 4, alignItems: 'center' },
  contTxt: { color: 'white', fontWeight: '600' },
});
