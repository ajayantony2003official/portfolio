// apiClient.js
import axios from "axios";

const apiClient = axios.create({
    baseURL: "http://localhost:8080/api",
});

// ---- API calls ---- //
export const getUsersList = () => apiClient.get("/users");

export default apiClient;