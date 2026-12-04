import axios from "axios"

export const ENDPOINT = {
    login: "/auth/login",
    signup: "/auth/signup",
    user: "/auth/profile",
logout: "/auth/logout",
adminLogin: "/auth/admin/login",
createPaymentOrder: "/payment/create-order",
verifyPayment: "/payment/verify-payment",
// cart
cart: "/cart",
addToCart: "/cart/items",
updateCartQuantity: (productId) => `/cart/items/${productId}`,
removeFromCart: (productId) => `/cart/items/${productId}`,
clearCart: "/cart",

    // category
    createCategory: "/categories/createCategory",
    allCategory: "/categories/allCategory",
    category: (id) => `/categories/category/${id}`,
    updateCategory: (id) => `/categories/category/${id}`,
    deleteCategory: (id) => `/categories/category/${id}`,
    // product
    createProduct: "/product/createProduct",
    allProduct: "/product/allProduct",
    product: (id) => `/product/product/${id}`,
    productsByCategory: (slug) => `/product/category/${slug}`,
    deleteProduct: (id) => `/product/product/${id}`,
    updateProduct: (id) => `/product/product/${id}`,

    //alluser
allUsers: "/users/allUsers",

}

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})