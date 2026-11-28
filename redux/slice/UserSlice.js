const { createSlice } = require("@reduxjs/toolkit");


const userSlice = createSlice({
    name: "userSlice",
    initialState: {
        isLoggedIn: false,
        user: null
    },
    reducers: {
        userLoggedInDetails: (state, action) => {
            state.isLoggedIn = true,
                state.user = action.payload
        },
        userLoggedOutDetails: (state, action) => {
            state.isLoggedIn = false,
                state.user = null
        }
    }

})


export const {userLoggedInDetails,userLoggedOutDetails} = userSlice.actions;

export default userSlice.reducer