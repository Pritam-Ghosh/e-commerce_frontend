import { configureStore } from "@reduxjs/toolkit";
import shoppingCartSlice from "../slice/CartSlice";

const store = configureStore({
    reducer: shoppingCartSlice
})

 export default store

 