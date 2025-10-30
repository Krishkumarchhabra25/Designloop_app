import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_BASE_URL ="http://192.168.31.56:5000/api/v1";

export const apiClient = axios.create({
    baseURL:API_BASE_URL,
    headers: {'Content-Type': 'application/json'}
})

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      console.log('🔐 Token before request:', token);
      
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('❌ Error reading token from AsyncStorage:', error);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.warn('⚠️ 401 Unauthorized - Token may be invalid or expired');
      
      // Optional: Clear token and redirect to login
      // await AsyncStorage.removeItem('token');
      // NavigationService.navigate('SignIn'); // If you have a navigation service
    }
    
    return Promise.reject(error);
  }
);