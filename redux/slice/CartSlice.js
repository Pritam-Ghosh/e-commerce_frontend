
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, ENDPOINT } from "@/lib/api";

// ============================================
// FETCH CART
// ============================================
export const fetchCart = createAsyncThunk(
    "cart/fetchCart",
    async (_, { rejectWithValue }) => {
        try {
            const resp = await api.get(ENDPOINT.cart);

            return (resp.data.cart?.items || []).map((item) => ({
                ...item.product,
                quantity: item.quantity,
            }));
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to fetch cart"
            );
        }
    }
);

// ============================================
// ADD TO CART
// ============================================
export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async ({ productId, quantity = 1 }, { rejectWithValue }) => {
        try {
            const resp = await api.post(ENDPOINT.addToCart, {
                productId,
                quantity,
            });

            return (resp.data.cart?.items || []).map((item) => ({
                ...item.product,
                quantity: item.quantity,
            }));
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to add product to cart"
            );
        }
    }
);

// ============================================
// REMOVE FROM CART
// ============================================
export const removeFromCart = createAsyncThunk(
    "cart/removeFromCart",
    async (productId, { rejectWithValue }) => {
        try {
            await api.delete(ENDPOINT.removeFromCart(productId));
            return productId;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to remove product"
            );
        }
    }
);

// ============================================
// UPDATE QUANTITY
// ============================================
export const updateCartQuantity = createAsyncThunk(
    "cart/updateCartQuantity",
    async ({ productId, quantity }, { rejectWithValue }) => {
        try {
            const resp = await api.patch(
                ENDPOINT.updateCartQuantity(productId),
                { quantity }
            );

            return (resp.data.cart?.items || []).map((item) => ({
                ...item.product,
                quantity: item.quantity,
            }));
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to update quantity"
            );
        }
    }
);

// ============================================
// CLEAR CART
// ============================================
export const clearCartAsync = createAsyncThunk(
    "cart/clearCart",
    async (_, { rejectWithValue }) => {
        try {
            await api.delete(ENDPOINT.clearCart);
            return [];
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to clear cart"
            );
        }
    }
);

// ============================================
// CART SLICE
// ============================================
const cartSlice = createSlice({
    name: "cart",

    initialState: {
        cartItems: [],
        loading: false,
        error: null,
    },

    reducers: {
        clearCart: (state) => {
            state.cartItems = [];
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // FETCH CART
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload;
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ADD TO CART
            .addCase(addToCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload;
            })
            .addCase(addToCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // REMOVE FROM CART
            .addCase(removeFromCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = state.cartItems.filter(
                    (item) => item._id !== action.payload
                );
            })
            .addCase(removeFromCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // UPDATE QUANTITY
            .addCase(updateCartQuantity.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateCartQuantity.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload;
            })
            .addCase(updateCartQuantity.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // CLEAR CART
            .addCase(clearCartAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(clearCartAsync.fulfilled, (state) => {
                state.loading = false;
                state.cartItems = [];
            })
            .addCase(clearCartAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearCart } = cartSlice.actions;

export default cartSlice.reducer;
