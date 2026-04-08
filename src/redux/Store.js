import {configureStore} from '@reduxjs/toolkit'
import cartReducer from './cartSilce.js'
export const store = configureStore({
    reducer:{
        cart:cartReducer
    }
}) 