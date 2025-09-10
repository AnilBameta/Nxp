import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pricing: [], // ["Paid", "Free", "View Only"] [0,1,2]
  search: "",
  sort: "name", // "name" | "priceHigh" | "priceLow"
  priceRange: [0, 999], // slider values
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setPricing: (state, action) => {
      state.pricing = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    resetFilters: () => initialState,
  },
});

export const { setPricing, setSearch, setSort, setPriceRange, resetFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
