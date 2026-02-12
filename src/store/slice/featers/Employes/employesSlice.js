import { createSlice } from "@reduxjs/toolkit";
import { FetchEmployes } from "../Thunk/FetchEmployes";


const initialState = {
     employes:[],
     loading:false,
     error:null,
}

const employesSlice = createSlice({
     name:'employe',
     initialState,
     reducers:{},
     extraReducers:(addbuilder)=>{
          addbuilder.addCase(FetchEmployes.pending,(state,action)=>{
               state.error = null;
               state.loading = true;
          }),
          addbuilder.addCase(FetchEmployes.fulfilled,(state,action)=>{
               state.loading = false;
               state.employes = action.payload
          }),
          addbuilder.addCase(FetchEmployes.rejected,(state,action)=>{
               state.loading = false;
               state.error = action.payload;
          })
     }
})

export const {changeLoading} = employesSlice.actions
export default employesSlice.reducer;