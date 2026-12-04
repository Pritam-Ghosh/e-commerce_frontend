import { configureStore } from "@reduxjs/toolkit";

import useReducer from "../slice/UserSlice";
import cartReducer from "../slice/CartSlice";
export const makeStore = () => {
    return configureStore({
        reducer: {
            user: useReducer,
            cart: cartReducer
        },
          // Disable Redux DevTools temporarily
    devTools: false,
    })
}


