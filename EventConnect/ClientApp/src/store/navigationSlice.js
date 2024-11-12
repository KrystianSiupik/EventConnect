import { createSlice } from "@reduxjs/toolkit";
import { useNavigate } from "react-router-dom";

// Stworzymy slice z funkcjami nawigacyjnymi
const navigationSlice = createSlice({
  name: "navigation",
  initialState: {
    navigate: null, // Przechowujemy funkcję do nawigacji
  },
  reducers: {
    setNavigate: (state, action) => {
      state.navigate = action.payload; // Zapisujemy funkcję nawigacyjną w stanie
    },
  },
});

export const { setNavigate } = navigationSlice.actions;
export default navigationSlice.reducer;
