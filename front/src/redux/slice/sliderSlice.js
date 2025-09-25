import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { slidesAPI } from "../../api/services";

export const fetchSliders = createAsyncThunk(
  "sliders/fetchSliders",
  async (_, thunkAPI) => {
    try {
      const response = await slidesAPI.getAll();
      return response.data;
    } catch (error) {
      console.error("Backend slider API error, using demo sliders:", error);
      // Agar backend ishlamasa, demo slider ma'lumotlari
      return [
        {
          id: 1,
          title: "Yangi Mahsulotlar",
          description: "Eng yaxshi narxlarda",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop",
          buttonText: "Hozir xarid qiling",
          link: "/products"
        },
        {
          id: 2,
          title: "Chegirmalar",
          description: "50% gacha chegirma",
          image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop",
          buttonText: "Chegirmalarni ko'ring",
          link: "/products"
        },
        {
          id: 3,
          title: "Yangi Koleksiya",
          description: "2024 yil yangi modellari",
          image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=400&fit=crop",
          buttonText: "Koleksiyani ko'ring",
          link: "/products"
        }
      ];
    }
  }
);

const sliderSlice = createSlice({
  name: "sliders",
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSliders.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSliders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchSliders.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default sliderSlice.reducer;
