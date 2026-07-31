import axios from "axios";
import { Product } from "../types/Product";


const api = axios.create({
    baseURL: "https://fakestoreapi.com"
});

export default api;

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get("/products");
  return response.data;
};