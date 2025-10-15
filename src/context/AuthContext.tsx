import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { IUser } from '../screens/auth/model/UserModel';
import auth from '@react-native-firebase/auth';
import { mapFirebaseUser } from '../screens/auth/auth_setup/authService';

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
    if (firebaseUser) {
      try {
        // Force refresh the user from Firebase
        await firebaseUser.reload();
        const refreshedUser = auth().currentUser;

        if (refreshedUser) {
          console.log("✅ User signed in:", refreshedUser.toJSON());
          setUser({
            uid: refreshedUser.uid,
            displayName: refreshedUser.displayName,
            email: refreshedUser.email,
            photoURL: refreshedUser.photoURL,
          });
        } else {
          console.log("🚫 No user found after reload");
          setUser(null);
        }
      } catch (error) {
        console.log("⚠️ Error reloading user:", error);
        setUser(null);
      }
    } else {
      console.log("🚫 No user signed in");
      setUser(null);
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


export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
