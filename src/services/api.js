// import axios from 'axios';
// const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';

// export const fetchProducts = (params = {}) => axios.get(`${API_BASE}/products`, { params }).then(r => r.data);
// export const fetchCategories = () => axios.get(`${API_BASE}/categories`).then(r => r.data);

// export const addOrder = (order) => axios.post(`${API_BASE}/orders`, order).then(r => r.data);
// export const updateOrder = (orderId, patch) => axios.patch(`${API_BASE}/orders/${orderId}`, patch).then(r => r.data);
// export const fetchOrdersByUser = (uid) => axios.get(`${API_BASE}/orders`, { params: { userUid: uid } }).then(r => r.data);


import axios from "axios";

const API_URL = "http://localhost:4000"; // ✅ No process.env here

export const getProducts = async () => (await axios.get(`${API_URL}/products`)).data;
export const getCategories = async () => (await axios.get(`${API_URL}/categories`)).data;
// export const updateOrderStatus = async (id, status) =>
//   axios.patch(`${API_URL}/orders/${id}`, { status });

export async function updateOrderStatus(id, status) {
  const res = await fetch(`http://localhost:4000/orders/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  return data; // ✅ return string, not object
}


export const addOrder = async (orderData) => {
  return axios.post(`${API_URL}/orders`, orderData);
};
export const fetchOrdersByUser = async (userId) => {
  const res = await axios.get(`${API_URL}/orders?userId=${userId}`);
  return res.data;
};

export const getProductById = async (id) => (await axios.get(`${API_URL}/products/${id}`)).data;


export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  return response.json();
};

export const fetchCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories`);
  return response.json();
};



// src/services/api.js
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export const addToWishlist = async (userEmail, product) => {
  // Check if the product is already in wishlist for this user
  const res = await fetch(`${API_BASE}/wishlist?userEmail=${userEmail}&productId=${product.id}`);
  const existing = await res.json();

  if (existing.length > 0) {
    alert("This item is already in your wishlist!");
    return;
  }

  // Add new item
  const newItem = {
    id: Date.now(),
    userEmail,
    productId: product.id,
    productName: product.name,
    price: product.price,
    image: product.image,
    category: product.category,
  };

  await fetch(`${API_BASE}/wishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newItem),
  });

  alert(`${product.name} added to wishlist!`);
};
