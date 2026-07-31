// Axios is an HTTP client that allows your application to communicate with web APIs
import axios from "axios";
import type { Product } from "../types/Product";

// Create Axios Instance
const api = axios.create({
    // Sets the root URL for every request.
    baseURL: "https://fakestoreapi.com"
});


// getProducts Function
// export: Makes this function available to other files
// const getProducts: Creates a function named getProducts
// async allows the function to wait for the response before continuing
// Promise: it returns a Promise, which represents a value that will be available in the future
// Product[]: The Promise eventually resolves to an array of Product objects
export const getProducts = async (): Promise<Product[]> => {
  // Make the Request
  const response = await api.get("/products");
  // Return the Data
  return response.data;
};

// getCategories Function
export const getCategories = async (): Promise<string[]> => {
  const response = await api.get("/products/categories");
  return response.data;
};

// getProductsByCategory Function
export const getProductsByCategory = async (
  // The function expects one argument.
  category: string
): Promise<Product[]> => {
  const response = await api.get(`/products/category/${category}`);
  return response.data;
};

export default api;

// This file is responsible for communicating with the FakeStore API. 
// Instead of making API requests directly inside your React components