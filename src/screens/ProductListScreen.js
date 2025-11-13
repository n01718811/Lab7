import React, { useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, selectAllProducts, selectProductsLoading, selectProductsError, clearError } from '../store/productsSlice';
import { selectCartTotalQuantity } from '../store/cartSlice';
import ProductCard from '../components/ProductCard';

export default function ProductListScreen({ navigation }) {
  const d = useDispatch();
  const products = useSelector(selectAllProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const count = useSelector(selectCartTotalQuantity);

  useEffect(() => { d(fetchProducts()); }, [d]);
  const refresh = () => { d(clearError()); d(fetchProducts()); };

  if (loading && products.length === 0)
    return <View style={st.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading products...</Text></View>;
  if (error && products.length === 0)
    return <View style={st.center}><Text style={st.err}>Error: {error}</Text><TouchableOpacity style={st.retry} onPress={refresh}><Text style={st.retryTxt}>Retry</Text></TouchableOpacity></View>;

  return (
    <View style={st.container}>
      <View style={st.header}>
        <Text style={st.title}>Products</Text>
        <TouchableOpacity style={st.cartBtn} onPress={() => navigation.navigate('Cart')}>
          <Text style={st.cartTxt}>🛒 Cart {count > 0 && `(${count})`}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={products}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} colors={['#3498db']} />}
      />
    </View>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: 'white' },
  title: { fontSize: 22, fontWeight: 'bold' },
  cartBtn: { backgroundColor: '#3498db', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  cartTxt: { color: 'white', fontWeight: '600' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  err: { color: '#e74c3c', marginBottom: 10 },
  retry: { backgroundColor: '#3498db', padding: 10, borderRadius: 4 },
  retryTxt: { color: 'white', fontWeight: '600' },
});
