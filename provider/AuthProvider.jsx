"use client"
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { api, ENDPOINT } from "../lib/api"
import { userLoggedInDetails } from "../redux/slice/UserSlice";
import { fetchCart, clearCart } from "../redux/slice/CartSlice";
function AuthProvider({ children }) {

    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    console.log("dispatch", dispatch)

useEffect(() => {
    const fetcher = async () => {
        try {
            const resp = await api.get(ENDPOINT.user);

            if (resp.data.status === "success") {
                dispatch(userLoggedInDetails(resp.data.user));

                // Fetch the logged-in user's cart
                dispatch(fetchCart());
            }
        } catch (err) {
            console.log("Auth check:", err.message);
            dispatch(clearCart());
        } finally {
            setLoading(false);
        }
    };

    fetcher();
}, [dispatch]);

    if (loading) {
        return (
            <div>
                loading...
            </div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}

export default AuthProvider