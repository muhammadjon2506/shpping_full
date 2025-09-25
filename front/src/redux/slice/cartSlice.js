import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { cartAPI } from "../../api/services";

// Async thunks
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await cartAPI.getAll(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

export const addToCartAsync = createAsyncThunk(
  'cart/addToCartAsync',
  async ({ product, userId }, { rejectWithValue }) => {
    try {
      const response = await cartAPI.add({ 
        id: product.id, 
        user_id: userId 
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

export const removeFromCartAsync = createAsyncThunk(
  'cart/removeFromCartAsync',
  async (cartItemId, { rejectWithValue }) => {
    try {
      await cartAPI.remove(cartItemId);
      return cartItemId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    total: 0,
    status: 'idle',
    error: null,
  },
  reducers: {
    // Local actions (for offline usage)
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }

      state.total = state.items.reduce(
        (sum, item) => sum + (item.datas?.price || item.price || 0) * (item.quantity || 1),
        0
      );
    },

    removeFromCart: (state, action) => {
      const idToRemove = action.payload;
      state.items = state.items.filter(item => (item.datas?.id || item.id) !== idToRemove);

      state.total = state.items.reduce(
        (sum, item) => sum + (item.datas?.price || item.price || 0) * (item.quantity || 1),
        0
      );
    },

    incrementQuantity: (state, action) => {
      const item = state.items.find(item => (item.datas?.id || item.id) === action.payload);
      if (item) item.quantity += 1;

      state.total = state.items.reduce(
        (sum, item) => sum + (item.datas?.price || item.price || 0) * (item.quantity || 1),
        0
      );
    },

    decrementQuantity: (state, action) => {
      const item = state.items.find(item => (item.datas?.id || item.id) === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;

      state.total = state.items.reduce(
        (sum, item) => sum + (item.datas?.price || item.price || 0) * (item.quantity || 1),
        0
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        // Calculate total from backend data
        state.total = action.payload.reduce(
          (sum, item) => sum + (item.datas?.price || 0) * (item.quantity || 1),
          0
        );
        state.error = null;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // Add to cart
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.total = state.items.reduce(
          (sum, item) => sum + (item.datas?.price || 0) * (item.quantity || 1),
          0
        );
        state.error = null;
      })
      .addCase(addToCartAsync.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Remove from cart
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        state.total = state.items.reduce(
          (sum, item) => sum + (item.datas?.price || 0) * (item.quantity || 1),
          0
        );
        state.error = null;
      })
      .addCase(removeFromCartAsync.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
