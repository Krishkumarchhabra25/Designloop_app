// src/screens/auth/viewmodels/PersonalInfoViewModel.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UpdateUserProfilePayload, userApi } from "../../../services/api/userApi";
import { mapBackendUserToIUser } from "../../../utils/userMapper";
import { updateUser, updateAccountSetupStep } from "../../../store/userSlice";
import { useAppDispatch } from "../../../hooks/hooks";

export const usePersonalInfoViewModel = () => { // ✅ Rename to start with 'use'
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  // ✅ All hooks must be at the top level
  const {
    data: setupStatus,
    isLoading: isLoadingStatus,
    error: statusError,
  } = useQuery({
    queryKey: ["setupStatus"],
    queryFn: userApi.checkSetupStatus,
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: true, // ✅ Always enabled, no conditional logic
  });

  const updatePersonalInfoMutation = useMutation({
    mutationFn: (payload: UpdateUserProfilePayload) =>
      userApi.UpdatePersonalInfo(payload),
    onSuccess: (response) => {
      console.log("Personal info updated successfully:", response);

      // Update Redux store with new user data
      const mappedUser = mapBackendUserToIUser(response.data.user);
      dispatch(updateUser(mappedUser));
      dispatch(updateAccountSetupStep(response.data.accountSetupStep));

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["setupStatus"] });
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
    onError: (error: any) => {
      console.error("Error updating personal info:", error);
    },
  });

  return {
    // Setup status query
    setupStatus: setupStatus?.data,
    isLoadingStatus,
    statusError,

    // Update mutation
    updatePersonalInfo: updatePersonalInfoMutation.mutate,
    isUpdating: updatePersonalInfoMutation.isPending,
    updateError: updatePersonalInfoMutation.error,
    updateSuccess: updatePersonalInfoMutation.isSuccess,
  };
};