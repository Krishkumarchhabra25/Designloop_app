// src/services/authService.ts
import { IUser, UserAuthResponse } from "../../screens/auth/model/UserModel";
import { mapBackendUserToIUser } from "../../utils/userMapper";
import { apiClient } from "../api";
import AsyncStorage from "@react-native-async-storage/async-storage";


export async function Login(idToken: string, provider: string): Promise<{ user: IUser; token: string }> {
  try {
    const response = await apiClient.post<UserAuthResponse>("/auth/firebase-login", { idToken, provider });

    const data = response.data?.data;
    if (!data) {
      throw new Error("Invalid response from server");
    }
    
    await AsyncStorage.setItem("token", data.token);

    const user: IUser = mapBackendUserToIUser(data.User);

    return { user, token: data.token };
  } catch (error: any) {
    console.error("Firebase login failed:", error?.response?.data || error.message);
    throw new Error(error?.response?.data?.message || "Login failed. Please try again.");
  }
}
