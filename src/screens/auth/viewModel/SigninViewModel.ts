// src/screens/auth/viewmodels/SigninViewModel.ts
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import auth from "@react-native-firebase/auth";
import { IUser } from "../model/UserModel";
import { ensureGoogleConfigured } from "../auth_setup/googleSignin";
import { Login } from "../../../services/api/authApi";


type SignInResult = { user?: IUser; error?: string };

export async function signInWithGoogle(): Promise<SignInResult> {
  try {
    ensureGoogleConfigured();
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    // Step 1: Sign in with Google
    const googleRes = await GoogleSignin.signIn();
    console.log('Google Sign-In response:', googleRes);

    const googleIdToken = (googleRes as any)?.idToken || (googleRes as any)?.data?.idToken;
    if (!googleIdToken) return { error: "No ID token returned from Google" };

    // Step 2: Create Firebase credential and sign in
    const credential = auth.GoogleAuthProvider.credential(googleIdToken);
    const firebaseUserCredential = await auth().signInWithCredential(credential);

    // Step 3: Get Firebase ID token from the signed-in Firebase user
    const firebaseIdToken = await firebaseUserCredential.user.getIdToken();
    console.log("Firebase ID token:", firebaseIdToken);

    // Step 4: Send Firebase ID token to backend
    const backendRes = await Login(firebaseIdToken, "google");

    return { user: backendRes.user };
  } catch (err: any) {
    console.warn("SigninViewModel.signInWithGoogle error", err);
    return { error: err?.message || "Google sign-in failed" };
  }
}
