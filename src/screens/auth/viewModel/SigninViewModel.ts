import { GoogleSignin } from "@react-native-google-signin/google-signin";
import auth from "@react-native-firebase/auth";
import { IUser } from "../model/UserModel";
import { ensureGoogleConfigured } from "../auth_setup/googleSignin";
import { Login } from "../../../services/api/authApi";
import AsyncStorage from "@react-native-async-storage/async-storage";

export async function signInWithGoogle(): Promise<{ user?: IUser; isNewUser?: boolean; error?: string }> {
  try {
    ensureGoogleConfigured();
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const googleRes = await GoogleSignin.signIn();
    const googleIdToken = (googleRes as any)?.idToken || (googleRes as any)?.data?.idToken;
    if (!googleIdToken) return { error: "No ID token returned from Google" };

    const credential = auth.GoogleAuthProvider.credential(googleIdToken);

    await auth().signInWithCredential(credential);

    const firebaseIdToken = await auth().currentUser?.getIdToken();
    if (!firebaseIdToken) return { error: "Failed to get Firebase ID token" };

    const backendRes = await Login(firebaseIdToken, "google");
       if (backendRes?.token) {
      await AsyncStorage.setItem("token", backendRes.token);
      console.log("🔑 Saved backend token to AsyncStorage");
    }

    return { user: backendRes.user, isNewUser: backendRes.isNewUser };
  } catch (err: any) {
    return { error: err?.message || "Google sign-in failed" };
  }
}
