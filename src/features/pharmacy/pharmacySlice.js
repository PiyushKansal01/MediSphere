import { createSlice } from '@reduxjs/toolkit';
import { pharmacyData } from '../../data/pharmacyData';

const initialState = {
  medicines: pharmacyData.medicines,
  categories: pharmacyData.categories,
  orders: pharmacyData.orders,
  searchText: '',
  selectedCategory: 'All',
  prescriptionFilter: 'All',
  currentPage: 1,
  itemsPerPage: 8,
  cart: [],
  confirmation: '',
};

const pharmacySlice = createSlice({
  name: 'pharmacy',
  initialState,
  reducers: {
    setSearchText(state, action) {
      state.searchText = action.payload;
      state.currentPage = 1;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setPrescriptionFilter(state, action) {
      state.prescriptionFilter = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    setItemsPerPage(state, action) {
      state.itemsPerPage = action.payload;
      state.currentPage = 1;
    },
    addToCart(state, action) {
      const medicine = action.payload;
      const cartItem = state.cart.find(item => item.id === medicine.id);
      const amount = medicine.quantity || 1;

      if (cartItem) {
        cartItem.quantity = Math.min(cartItem.quantity + amount, medicine.stock);
      } else {
        state.cart.push({
          id: medicine.id,
          name: medicine.name,
          priceINR: medicine.priceINR,
          imageUrl: medicine.imageUrl,
          strength: medicine.strength,
          dosageForm: medicine.dosageForm,
          prescriptionType: medicine.prescriptionType,
          quantity: Math.min(amount, medicine.stock),
        });
      }

      state.confirmation = `${medicine.name} added to your cart.`;
    },
    removeFromCart(state, action) {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    updateQty(state, action) {
      const cartItem = state.cart.find(item => item.id === action.payload.id);
      const medicine = state.medicines.find(item => item.id === action.payload.id);

      if (cartItem && medicine) {
        const quantity = Number(action.payload.quantity) || 1;
        cartItem.quantity = Math.max(1, Math.min(quantity, medicine.stock));
      }
    },
    clearCart(state) {
      state.cart = [];
    },
    buyNow(state, action) {
      const { medicine, quantity = 1 } = action.payload;
      const orderQuantity = Math.min(quantity, medicine.stock);

      state.orders.unshift({
        id: `order-${Date.now()}`,
        date: new Date().toISOString(),
        status: 'Demo order placed',
        items: [{
          id: medicine.id,
          name: medicine.name,
          priceINR: medicine.priceINR,
          quantity: orderQuantity,
        }],
        totalINR: medicine.priceINR * orderQuantity,
      });
      state.confirmation = `Your demo order for ${medicine.name} is confirmed.`;
    },
    checkoutCart(state) {
      if (state.cart.length === 0) return;

      const items = state.cart.map(item => ({
        id: item.id,
        name: item.name,
        priceINR: item.priceINR,
        quantity: item.quantity,
      }));

      state.orders.unshift({
        id: `order-${Date.now()}`,
        date: new Date().toISOString(),
        status: 'Demo order placed',
        items,
        totalINR: items.reduce((total, item) => total + item.priceINR * item.quantity, 0),
      });
      state.cart = [];
      state.confirmation = 'Your demo order is confirmed.';
    },
    dismissConfirmation(state) {
      state.confirmation = '';
    },
  },
});

export const {
  setSearchText,
  setSelectedCategory,
  setPrescriptionFilter,
  setCurrentPage,
  setItemsPerPage,
  addToCart,
  removeFromCart,
  updateQty,
  clearCart,
  buyNow,
  checkoutCart,
  dismissConfirmation,
} = pharmacySlice.actions;

export default pharmacySlice.reducer;
