import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth", // tumhare backend URL
});

export default API;
