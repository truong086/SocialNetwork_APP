import { getToken } from "@/src/utils/tokenStorage";
import axios from "axios";

const api = axios.create({
    baseURL: "http://172.20.10.3:5238"
})

api.interceptors.request.use(async (config) => {
    const token = await getToken()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api