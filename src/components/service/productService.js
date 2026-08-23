import api from "../api/axios";

export const getProducts = () => {
    return api.get("/products");
};

export const createProduct = (product) => {
    return api.post("/products", product);
};