import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getProducts = async (page = 1, search = '', categories = []) => {
  const params = new URLSearchParams();
  params.append('page', page);
  if (search) params.append('search', search);
  if (categories.length > 0) params.append('categories', categories.join(','));

  const response = await axios.get(`${API_URL}/products?${params}`);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await axios.post(`${API_URL}/products`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/products/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await axios.get(`${API_URL}/categories`);
  return response.data;
};
