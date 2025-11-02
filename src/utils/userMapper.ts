// src/utils/userMapper.ts

import { IUser, UserModel } from "../screens/auth/model/UserModel";


export function mapBackendUserToIUser(bu: UserModel): IUser {
  return {
    uid: bu._id,
    name: bu.name ?? null,
    username: bu.username ?? null,
    email: bu.email ?? null,
    provider: bu.provider,
    firebaseUid: bu.firebaseUid ?? null,
    profilePhoto: bu.profilePhoto ?? null,
    bioTagline: bu.bioTagline ?? null,
    summary: bu.summary ?? null,
    dob: bu.dob ?? null,
    gender: bu.gender ?? null,
    location: bu.location ?? null,
    socialLinks: bu.socialLinks ?? {},
    portfolioLinks: bu.portfolioLinks ?? {},
    designNicheTags: bu.designNicheTags ?? [],
    experience: bu.experience ?? [],
    education: bu.education ?? [],
    projects: bu.projects ?? [],
    totalProfileViews: bu.totalProfileViews ?? 0,
    followerCount: bu.followerCount ?? 0,
    followingCount: bu.followingCount ?? 0,
    createdAt: bu.createdAt ?? undefined,
    updatedAt: bu.updatedAt ?? undefined,
    accountSetupStep: bu.accountSetupStep ?? 0,
    isAccountSetupComplete: bu.isAccountSetupComplete ?? false,
  };
}
