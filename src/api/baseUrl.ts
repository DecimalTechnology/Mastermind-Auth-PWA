import axios from "axios";


const baseLink = import.meta.env.VITE_MODE === "development" ? import.meta.env.VITE_API_URL_DEV : import.meta.env.VITE_API_URL_PROD;

export const BaseUrl = axios.create({
    baseURL: baseLink,
    withCredentials: true,
});