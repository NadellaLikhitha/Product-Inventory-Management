import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

export const getProducts = () => {
    return axios.get(API_URL);
};

export const searchProducts = (name) => {
    return axios.get(`${API_URL}/search?name=${name}`);
};

export const addProduct = (product) => {
    return axios.post(API_URL, product);
};

export const updateProduct = (id, product) => {
    return axios.put(`${API_URL}/${id}`, product);
};

export const deleteProduct = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};