// src/setup/authService.ts
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { IUser } from "../model/UserModel";

export function mapFirebaseUser(u: FirebaseAuthTypes.User): IUser {
  return {
    uid: u.uid,
    name: u.displayName ?? null,
    email: u.email ?? null,
    profilePhoto: u.photoURL ?? null,
  } as IUser;
}

export async function signInWithCredential(
  credential: FirebaseAuthTypes.AuthCredential
): Promise<IUser> {
  const userCredential = await auth().signInWithCredential(credential);
  return mapFirebaseUser(userCredential.user);
}

export async function signOut(): Promise<void> {
  await auth().signOut();
}

export function getCurrentUser(): IUser | null {
  const u = auth().currentUser;
  return u ? mapFirebaseUser(u) : null;
}
