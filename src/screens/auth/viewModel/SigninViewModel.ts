// src/screens/auth/viewmodels/SigninViewModel.ts
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import { IUser } from '../model/UserModel';
import { ensureGoogleConfigured } from '../auth_setup/googleSignin';
import { signInWithCredential } from '../auth_setup/authService';


type SignInResult = { user?: IUser; error?: string };

export async function signInWithGoogle(): Promise<SignInResult> {
  try {
    ensureGoogleConfigured();
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const res = await GoogleSignin.signIn();

    const idToken: string | undefined = (res as any).idToken || (res as any)?.data?.idToken;
    if (!idToken) return { error: 'No ID token returned from Google' };

    const credential = auth.GoogleAuthProvider.credential(idToken);
    const user = await signInWithCredential(credential);
    return { user };
  } catch (err: any) {
    console.warn('SigninViewModel.signInWithGoogle error', err);
    return { error: err?.message || 'Google sign-in failed' };
  }
}
