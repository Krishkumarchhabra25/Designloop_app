// src/setup/googleSignin.ts
import { GoogleSignin } from '@react-native-google-signin/google-signin';

let configured = false;

export function ensureGoogleConfigured() {
  if (configured) return;
  GoogleSignin.configure({
    offlineAccess: false,
      webClientId: '720690295655-65t7rbhtr8o0b0ud7ha0t3imalu6n7mv.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
  });
  configured = true;
}
