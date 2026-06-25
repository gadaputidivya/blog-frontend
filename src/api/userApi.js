import axios from "axios";

const API = "http://localhost:8080/api/users";

export const signupUser = (data) =>
  axios.post(`${API}/signup`, data);

export const loginUser = (data) =>
  axios.post(`${API}/login`, data);