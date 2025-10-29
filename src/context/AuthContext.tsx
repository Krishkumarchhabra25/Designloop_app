// AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import auth from "@react-native-firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ASYNC_KYES } from '../storage/asyncKeys';
import { userApi } from "../services/api/userApi"; // <-- ensure correct path
import { IUser } from "../screens/auth/model/UserModel";

type AuthContextType = {
  user: IUser | null;
  setUser: (u: IUser | null) => void;
  loading: boolean;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);

  // persist or clear ACCOUNT_PROGRESS when user changes
  const handleSetUser = async (u: IUser | null) => {
    console.log("👤 setUser:", u ? `${u.name} (step: ${u.accountSetupStep})` : "null");

    if (u === null) {
      try {
        await AsyncStorage.removeItem(ASYNC_KYES.ACCOUNT_PROGRESS);
        console.log("🗑️ AsyncStorage cleared on user null");
      } catch (error) {
        console.error("⚠️ Failed to clear AsyncStorage:", error);
      }
      setUserState(null);
      return;
    }

    // persist step if backend provided it
    try {
      if (typeof u.accountSetupStep === "number") {
        await AsyncStorage.setItem(ASYNC_KYES.ACCOUNT_PROGRESS, String(u.accountSetupStep));
        console.log("💾 Saved account step to AsyncStorage:", u.accountSetupStep);
      } else {
        // if no step, remove stored value to avoid stale routing
        await AsyncStorage.removeItem(ASYNC_KYES.ACCOUNT_PROGRESS);
      }
    } catch (err) {
      console.error("⚠️ Error saving account progress:", err);
    }

    setUserState(u);
  };

  const logout = async () => {
    try {
      console.log("🚪 Logging out...");
      await AsyncStorage.removeItem(ASYNC_KYES.ACCOUNT_PROGRESS);
      await auth().signOut();
      await handleSetUser(null);
      console.log("✅ Logout complete");
    } catch (error) {
      console.error("⚠️ Logout error:", error);
    }
  };

  useEffect(() => {
    console.log("🔥 Setting up onAuthStateChanged");

    const unsubscribe = auth().onAuthStateChanged(async (firebaseUser) => {
      console.log("🔥 Auth state changed:", !!firebaseUser);

      if (!firebaseUser) {
        console.log("🚫 No Firebase user - clearing state");
        await AsyncStorage.removeItem(ASYNC_KYES.ACCOUNT_PROGRESS);
        setUserState(null);
        setLoading(false);
        return;
      }

      // If we already have a user with backend data, skip fetching
      if (user && typeof user.accountSetupStep === "number") {
        console.log("✅ User already has backend data, skipping fetch");
        setLoading(false);
        return;
      }

      // Build minimal user while we fetch backend data
      const minimalUser: IUser = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName ?? undefined,
        email: firebaseUser.email ?? undefined,
        profilePhoto: firebaseUser.photoURL ?? undefined,
        provider: "google",
        firebaseUid: firebaseUser.uid,
      };

      setUserState(minimalUser);
      setLoading(false);

      // Try fetching backend user / setup status to populate full user object
      try {
        console.log("🔁 Fetching backend user/setup status...");
        const resp = await userApi.checkSetupStatus(); // returns SetupStatusResponse
        if (resp?.success && resp.data) {
          const backendUser = resp.data.user;
          // build the full IUser object expected by your app
          const fullUser: IUser = {
            ...minimalUser,
            uid: backendUser.id ?? undefined,
            name: backendUser.name ?? minimalUser.name,
            email: backendUser.email ?? minimalUser.email,
            profilePhoto: backendUser.profilePhoto ?? minimalUser.profilePhoto,
            accountSetupStep: resp.data.accountSetupStep,
            isAccountSetupComplete: resp.data.isAccountSetupComplete,
            // add other fields mapped from your backend user as needed
          };

          // persist step and set user
          await AsyncStorage.setItem(ASYNC_KYES.ACCOUNT_PROGRESS, String(resp.data.accountSetupStep));
          setUserState(fullUser);
          console.log("✅ Backend user loaded, step:", resp.data.accountSetupStep);
        } else {
          console.warn("⚠️ checkSetupStatus returned no data, keeping minimal user");
        }
      } catch (err) {
        console.error("⚠️ Failed to fetch backend user:", err);
        // keep minimal user — navigation will fallback to AsyncStorage if available
      }
    });

    return () => unsubscribe();
    // Note: intentionally no `user` dependency so this runs only once on mount/unmount
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      setUser: handleSetUser,
      loading,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
