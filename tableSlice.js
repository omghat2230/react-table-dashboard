import { createSlice } from "@reduxjs/toolkit";
import { dummyData } from "../data/dummyData";

const tableSlice = createSlice({
  name: "table",
  initialState: {
    data: dummyData,
    filteredData: dummyData,
  },
  reducers: {
    addRow: (state, action) => {
      state.data.push({
        id: state.data.length + 1, // ID only here ✅
        ...action.payload,
      });
      state.filteredData = [...state.data]; // important
    },
    setFilteredData: (state, action) => {
      state.filteredData = action.payload;
    },
  },
});

export const { addRow, setFilteredData } = tableSlice.actions;
export default tableSlice.reducer;
