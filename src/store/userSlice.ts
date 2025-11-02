// src/store/slices/userSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IUser } from "../screens/auth/model/UserModel";

interface UserState {
  user: IUser | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Set complete user object
    setUser: (state, action: PayloadAction<IUser | null>) => {
      state.user = action.payload;
      state.error = null;
    },
    
    // Update partial user data (for edit profile)
    updateUser: (state, action: PayloadAction<Partial<IUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    
    // Update basic info
    updateBasicInfo: (state, action: PayloadAction<{
      name?: string;
      bioTagline?: string;
      summary?: string;
      location?: string;
      gender?: 'Male' | 'Female' | 'Other';
      dob?: Date | string;
    }>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    
    // Update social links
    updateSocialLinks: (state, action: PayloadAction<{
      linkedIn?: string;
      facebook?: string;
      twitter?: string;
      instagram?: string;
    }>) => {
      if (state.user) {
        state.user.socialLinks = {
          ...state.user.socialLinks,
          ...action.payload,
        };
      }
    },
    
    // Update account setup step
    updateAccountSetupStep: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.accountSetupStep = action.payload;
        if (action.payload >= 2) {
          state.user.isAccountSetupComplete = true;
        }
      }
    },
    
    // Update profile photo
    updateProfilePhoto: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.profilePhoto = action.payload;
      }
    },
    
    // Update design niche tags
    updateDesignNicheTags: (state, action: PayloadAction<string[] | undefined>) => {
      if (state.user) {
        state.user.designNicheTags = action.payload ?? [];
      }
    },
    
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    // Set error
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    // Clear user (logout)
    clearUser: (state) => {
      state.user = null;
      state.error = null;
      state.isLoading = false;
    },
  },
});

export const {
  setUser,
  updateUser,
  updateBasicInfo,
  updateSocialLinks,
  updateAccountSetupStep,
  updateProfilePhoto,
  updateDesignNicheTags,
  setLoading,
  setError,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;