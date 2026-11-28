import { configureStore } from "@reduxjs/toolkit";

import useReducer from "../slice/UserSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            user: useReducer
        },
          // Disable Redux DevTools temporarily
    devTools: false,
    })
}


