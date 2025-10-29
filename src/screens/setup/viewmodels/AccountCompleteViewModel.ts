// src/screens/auth/viewmodels/AccountCompleteViewModel.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi, CompleteSetupResponse } from "../../../services/api/userApi";
import { mapBackendUserToIUser } from "../../../utils/userMapper";
// adjust this import path depending on your project layout:
import { updateUser, updateAccountSetupStep } from "../../../store/userSlice";
import { useAppDispatch } from "../../../hooks/hooks";

export const useAccountCompleteViewModel = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  const mutation = useMutation({
    // no payload required
    mutationFn: () => userApi.CompleteAccountSetup(),
    onSuccess: (response: CompleteSetupResponse) => {
      // map backend user -> frontend IUser
      const mappedUser = mapBackendUserToIUser(response.data.user);

      // update redux store
      dispatch(updateUser(mappedUser));
      dispatch(updateAccountSetupStep(response.data.accountSetupStep));

      if (response.data.accountSetupStep >= 3) {
        // also mark as complete
        dispatch(updateUser({ isAccountSetupComplete: true }));
      }

      // Invalidate relevant queries so UI updates
      queryClient.invalidateQueries({ queryKey: ["setupStatus"] });
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
    onError: (error: any) => {
      console.error("Account completion failed:", error);
    },
  });

  return {
    // call this to start the completion process
    completeSetup: mutation.mutate,
    completeSetupAsync: mutation.mutateAsync,
    isCompleting: mutation.isPending,
    completeError: mutation.error,
    completeSuccess: mutation.isSuccess,
  };
};
