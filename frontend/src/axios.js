import axios from "axios";

const API = axios.create({
  baseURL: "/", // رابط الباك إند
});

export default API;
