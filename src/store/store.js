import {configureStore} from '@reduxjs/toolkit'
import employesSlice from './slice/featers/Employes/employesSlice'
import NewEmployeFormSlice from './slice/featers/FormData/FormDataSlice'
import popupSlice from './slice/featers/other/popup'

const store = configureStore({
     reducer:{
          employesSlice,
          NewEmployeFormSlice,
          popupSlice,
     },
})


export default store;