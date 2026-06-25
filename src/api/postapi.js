import axios from "axios";

const API_URL = "http://localhost:8080/posts";

export const getPosts = () => {
  return axios.get(API_URL);
};

export const createPost = (post) => {
  return axios.post(API_URL, post);
};

export const deletePost = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};