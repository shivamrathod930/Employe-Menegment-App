import { createSlice } from "@reduxjs/toolkit";

const initialState = {
     name:null,
     email:null,
     Boi:null,
     ImageUrl:null
}

const NewEmployeFormSlice = createSlice({
     name:'NewEmployeform',
     initialState,
     reducers:{
          setName:(state,action)=>{
               state.name = action.payload;
          },
          setEmail:(state,action)=>{
               state.email = action.payload
          },
          setImageUrl:(state,action)=>{
               state.ImageUrl = action.payload
          },
          setBoi:(state,action)=>{
               state.Boi = action.payload
          }
     }
})


export const {setName,setEmail,setImageUrl,setBoi} = NewEmployeFormSlice.actions
export default NewEmployeFormSlice.reducer