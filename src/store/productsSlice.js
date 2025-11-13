import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const res = await axios.get('https://fakestoreapi.com/products?limit=10');
    return res.data;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], loading: false, error: null },
  reducers: { clearError: (s) => { s.error = null; } },
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
     .addCase(fetchProducts.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  },
});

export const { clearError } = productsSlice.actions;
export const selectAllProducts = (s) => s.products.items;
export const selectProductsLoading = (s) => s.products.loading;
export const selectProductsError = (s) => s.products.error;
export const selectProductById = (s, id) => s.products.items.find(p => p.id === id);
export default productsSlice.reducer;
