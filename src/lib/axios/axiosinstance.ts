import axios, { InternalAxiosRequestConfig } from "axios";

const axiosinstance = axios.create({
    baseURL:'https://fakestoreapi.com',
});

axiosinstance.interceptors.request.use((config:InternalAxiosRequestConfig)=>{
    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
    return config;
})

export default axiosinstance;