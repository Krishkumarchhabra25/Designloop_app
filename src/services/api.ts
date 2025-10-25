import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_BASE_URL ="http://192.168.31.55:5000/api/v1";

export const apiClient = axios.create({
    baseURL:API_BASE_URL,
    headers: {'Content-Type': 'application/json'}
})

apiClient.interceptors.request.use(
    async (config) => {
        try {
            const token = await  AsyncStorage.getItem('token');
            if(token && config.headers){
                config.headers.Authorization = `Bearer ${token}`
            }

        } catch (error:any) {
             console.log("Error retrieving token from storage" , error.message)
        }
        return config;
    },
    (error) => Promise.reject(error)
)