import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { productsAPI } from "../../api/services";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      const response = await productsAPI.getAll();
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || "Mahsulotlarni yuklashda xatolik yuz berdi"
      );
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    data: [],
    categories: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload.map((item) => {
          return {...item, isLiked: false };
        });
        const categoriesAll = action.payload.map((item) => {
          return item.category;
        });

        const categories = Array.from(new Set(categoriesAll));
        state.categories = categories;
        
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default productsSlice.reducer;
