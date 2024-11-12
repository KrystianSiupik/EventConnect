import { configureStore } from "@reduxjs/toolkit";
import navigationReducer from "./navigationSlice"; // Użyjemy slice do zarządzania funkcjami

export const store = configureStore({
  reducer: {
    navigation: navigationReducer, // Dodajemy nasz slice do store
  },
});
