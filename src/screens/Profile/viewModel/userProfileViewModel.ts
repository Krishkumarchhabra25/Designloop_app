// src/screens/auth/viewmodels/UserProfileViewModel.ts
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { userApi } from "../../../services/api/userApi";
import { mapBackendUserToIUser } from "../../../utils/userMapper";
import { IUser, UserModel } from "../../auth/model/UserModel";

/**
 * Matches backend response shape for /profile
 */
export type GetProfileResponse = {
  success: boolean;
  message: string;
  data: {
    user: UserModel;
  };
};

/**
 * useUserProfileViewModel
 * - Fetches authenticated user profile
 * - Typed with React Query v5 generics
 * - Maps backend user shape to frontend IUser model
 */
export const useUserProfileViewModel = (): {
  user: IUser | null;
  rawResponse?: GetProfileResponse;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  error: unknown;
  refetch: () => Promise<GetProfileResponse | undefined>;
} => {
  const queryKey = ["userProfile"] as const;

  const {
    data: rawResponse,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  }: UseQueryResult<GetProfileResponse, Error> = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await userApi.getProfile();
      return res;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // replaced `cacheTime` (React Query v5)
    retry: 1, // optional: retry once if it fails
    refetchOnWindowFocus: false, // prevents unwanted refetches
  });

  // Map backend user → frontend IUser
  const user = rawResponse?.data?.user
    ? mapBackendUserToIUser(rawResponse.data.user)
    : null;

  const refetchWrapped = async (): Promise<GetProfileResponse | undefined> => {
    const result = await refetch();
    return result.data;
  };

  return {
    user,
    rawResponse,
    isLoading,
    isFetching,
    isError,
    error,
    refetch: refetchWrapped,
  };
};
