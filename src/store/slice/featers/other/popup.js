import { createSlice } from "@reduxjs/toolkit";

const initialState = {
     NewEmploye:false,
     EditEmploye:false,
     Delete:false,
}

const popupSlice = createSlice({
     name:'popup',
     initialState,
     reducers:{
          changeNewEmploye:(state,action)=>{
               state.NewEmploye = !state.NewEmploye;
          },
          changeEditEmploye:(state,action)=>{
               state.EditEmploye = !state.EditEmploye;
          }
     },
})

export const {changeNewEmploye,changeEditEmploye} = popupSlice.actions
export default popupSlice.reducer