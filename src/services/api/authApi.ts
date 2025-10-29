// src/services/authService.ts
import { IUser, UserAuthResponse } from "../../screens/auth/model/UserModel";
import { mapBackendUserToIUser } from "../../utils/userMapper";
import { apiClient } from "../api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ASYNC_KYES } from "../../storage/asyncKeys";

export async function Login(
  idToken: string,
  provider: string
): Promise<{ user: IUser; token: string; isNewUser: boolean }> {
  try {
    const response = await apiClient.post<UserAuthResponse>(
      "/auth/firebase-login",
      { idToken, provider }
    );

    const data = response.data?.data;
    if (!data) throw new Error("Invalid response from server");

    // ✅ Destructure correctly using 'User' as returned from backend
    const { User, token, isNewUser = false } = data;

    console.log("✅ Backend response - User:", User);
    console.log("✅ Backend response - isNewUser:", isNewUser);

    if (!User) throw new Error("User not found in backend response");

    await AsyncStorage.setItem("token", token);

    // Save step progress for navigation
    if (User.accountSetupStep !== undefined) {
      await AsyncStorage.setItem(
        ASYNC_KYES.ACCOUNT_PROGRESS,
        User.accountSetupStep.toString()
      );
    }

    // Map backend user to frontend IUser
    const mappedUser: IUser = mapBackendUserToIUser(User);

    return { user: mappedUser, token, isNewUser };
  } catch (error: any) {
    console.error(
      "Firebase login failed:",
      error?.response?.data || error.message
    );
    throw new Error(
      error?.response?.data?.message || "Login failed. Please try again."
    );
  }
}