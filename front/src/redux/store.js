import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage
import { combineReducers } from "@reduxjs/toolkit";

import productsReducer from "./slice/productSlice";
import cartReducer from "./slice/cartSlice";
import wishlistReducer from "./slice/wishListSlice";
import sliderReducer from "./slice/sliderSlice";
import authReducer from "./slice/authSlice";

// Persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cartItems", "wishlist"], // Faqat cart va wishlist saqlanadi
};

const rootReducer = combineReducers({
  products: productsReducer,
  cartItems: cartReducer,
  wishlist: wishlistReducer,
  sliders: sliderReducer,
  auth: authReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
export default store;
