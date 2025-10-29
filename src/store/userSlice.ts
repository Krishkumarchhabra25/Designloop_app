// src/store/slices/userSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IUser } from "../screens/auth/model/UserModel";

interface UserState {
  user: IUser | null;
}

const initialState: UserState = {
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<IUser | null>) => {
      state.user = action.payload;
    },
    updateUser: (state, action: PayloadAction<Partial<IUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    updateAccountSetupStep: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.accountSetupStep = action.payload;
        if (action.payload >= 2) {
          state.user.isAccountSetupComplete = true;
        }
      }
    },
    updateProfilePhoto: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.profilePhoto = action.payload;
      }
    },
    updateDesignNicheTags: (state, action: PayloadAction<string[] | undefined>) => {
  if (state.user) {
    state.user.designNicheTags = action.payload ?? []; // or keep undefined if you prefer
  }
},
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const {
  setUser,
  updateUser,
  updateAccountSetupStep,
  updateProfilePhoto,
  updateDesignNicheTags,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;