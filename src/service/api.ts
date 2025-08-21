import api from "../utils/axios";
import type { DataRegister, DataLogin } from "../types/AuthTypes";
import type { ProductRequste } from "../types/ProductsTypes";
const authAPI = {
    login:(data:DataLogin)=> api.post('/auth/login', data),
    register:(data:DataRegister)=> api.post('/auth/register', data),
}

const productAPI = {
    getProducts:()=> api.get("/products?page=1&limit=10"),
    createProduct:(data:ProductRequste)=> api.post("/products", data),
    updateProduct:(id:string, data:ProductRequste) => api.put(`/products/${id}`, data),
    daleteProduct : (id:string) => api.delete(`products/${id}`),
}

export { authAPI, productAPI }