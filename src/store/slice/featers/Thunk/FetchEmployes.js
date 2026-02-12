import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosinstance from "../../Axiosinstance/Axios";


const FetchEmployes = createAsyncThunk(
     'employe/FetchEmployes',
     async ({method ='get',id = null, data = null , },{rejectWithValue})=>{
          try {
               const Employes = await axiosinstance({
                    method:method,
                    url:id ? `/class/${id}` : '/class',
                    data:data
               })
               return Employes.data
          } catch (error) {
               return rejectWithValue('something went wrong')
          }
     }
)

export {
     FetchEmployes,
}