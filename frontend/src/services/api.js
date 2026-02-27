import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getImages = () => API.get("/images");
export const addImage = (data) => API.post("/images", data);
export const deleteImage = (id) => API.delete(`/images/${id}`);