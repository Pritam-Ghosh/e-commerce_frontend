"use client"
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { api, ENDPOINT } from "../lib/api"
import { userLoggedInDetails } from "../redux/slice/UserSlice";
function AuthProvider({ children }) {

    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    console.log("dispatch", dispatch)

    useEffect(() => {
        const fetcher = async () => {
            try {
                setLoading(true)
                const resp = await api.get(ENDPOINT.user)

                if (resp.data.status === "success") {
                    dispatch(userLoggedInDetails(resp.data.user))
                }

            } catch (err) {
                console.log("err: ", err.message)
            }
            finally {
                setLoading(false)
            }
        }

        fetcher()
    }, [])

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