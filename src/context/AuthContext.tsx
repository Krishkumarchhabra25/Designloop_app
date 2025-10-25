import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import auth from "@react-native-firebase/auth";
import { IUser } from "../screens/auth/model/UserModel";

type AuthContextType = {
  user: IUser | null;
  setUser: (u: IUser | null) => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (firebaseUser) => {
      try {
        if (firebaseUser) {
          await firebaseUser.reload();
          const refreshedUser = auth().currentUser;

          if (refreshedUser) {
            console.log("✅ Firebase User signed in:", refreshedUser.toJSON());

      
            const mappedUser: IUser = {
              uid: refreshedUser.uid,
              name: refreshedUser.displayName,
              email: refreshedUser.email,
              profilePhoto: refreshedUser.photoURL,
              provider: "google",
              firebaseUid: refreshedUser.uid,
            };

            setUser(mappedUser);
          } else {
            console.log("🚫 No refreshed user found after reload");
            setUser(null);
          }
        } else {
          console.log("🚫 No Firebase user signed in");
          setUser(null);
        }
      } catch (error) {
        console.log("⚠️ Error during user reload:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
