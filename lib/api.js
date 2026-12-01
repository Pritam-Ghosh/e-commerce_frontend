import axios from "axios"

export const ENDPOINT = {
    login: "/auth/login",
    signup: "/auth/signup",
    user: "/profile",

    // category
    createCategory: "/categories/createCategory",
    allCategory: "/categories/allCategory",
    category: (id) => `/categories/category/${id}`,


    // product
    allProduct: "/product/allProduct",
    product: (id) => `/product/product/${id}`,
    productsByCategory: (slug) => `/product/category/${slug}`,

}

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})