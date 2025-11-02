// src/types/UserTypes.ts
export type Gender = "Male" | "Female" | "Other";
export type Provider = "google" | "apple" | "local";

export interface UserModel {
  _id: string;
  name?: string;
  username?: string;
  email?: string;
  provider?: Provider;
  firebaseUid?: string;
  profilePhoto?: string;
  bioTagline?: string;
  summary?: string;
  dob?: string | null;
  gender?: Gender | null;
  location?: string | null;
  socialLinks?: Record<string, string | null>;
  portfolioLinks?: Record<string, string | null>;
  designNicheTags?: string[];
  experience?: any[];
   education?: any[];
  projects?: any[];
  totalProfileViews?: number;
  followerCount?: number;
  followingCount?: number;
  createdAt?: string;
  updatedAt?: string;
    accountSetupStep?: number;
  isAccountSetupComplete?: boolean;
}

export interface UserAuthResponse {
  success: boolean;
  message: string;
  data: {
    User: UserModel;
    token: string;
    isNewUser:boolean
  };
}

export interface IUser {
  uid: string;
  name?: string | null;
  username?: string | null;
  email?: string | null;
  provider?: Provider;
  firebaseUid?: string | null;
  profilePhoto?: string | null;
  bioTagline?: string | null;
  summary?: string | null;
  dob?: string | Date | null;
  gender?: Gender | null;
  location?: string | null;
  socialLinks?: Record<string, string | null>;
  portfolioLinks?: Record<string, string | null>;
  designNicheTags?: string[];
  experience?: any[];
  education?: any[];
  projects?: any[];
  totalProfileViews?: number;
  followerCount?: number;
  followingCount?: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
    accountSetupStep?: number;
  isAccountSetupComplete?: boolean;
}
