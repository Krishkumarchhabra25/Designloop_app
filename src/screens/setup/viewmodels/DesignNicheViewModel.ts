// src/screens/auth/viewmodels/DesignNicheViewModel.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateDesignNichePayload, userApi } from "../../../services/api/userApi";
import { mapBackendUserToIUser } from "../../../utils/userMapper";
import { updateUser, updateAccountSetupStep, updateDesignNicheTags } from "../../../store/userSlice";
import { useAppDispatch } from "../../../hooks/hooks";

export const useDesignNicheViewModel = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  // Mutation to update design niche
  const updateDesignNicheMutation = useMutation({
    mutationFn: (payload: UpdateDesignNichePayload) =>
      userApi.UpdateDesignNiche(payload),
    onSuccess: (response) => {
      console.log("Design niche updated successfully:", response);

      // Update Redux store with new user data
      const mappedUser = mapBackendUserToIUser(response.data.user);
      dispatch(updateUser(mappedUser));
      dispatch(updateAccountSetupStep(response.data.accountSetupStep));

dispatch(updateDesignNicheTags(response?.data?.user?.designNicheTags ?? []));

      // Mark account setup as complete if step >= 2
      if (response.data.accountSetupStep >= 2) {
        dispatch(updateUser({ isAccountSetupComplete: true }));
      }

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["setupStatus"] });
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
    onError: (error: any) => {
      console.error("Error updating design niche:", error);
    },
  });

  return {
    updateDesignNiche: updateDesignNicheMutation.mutate,
    isUpdating: updateDesignNicheMutation.isPending,
    updateError: updateDesignNicheMutation.error,
    updateSuccess: updateDesignNicheMutation.isSuccess,
  };
};