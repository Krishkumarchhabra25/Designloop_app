import { UserModel } from "../../screens/auth/model/UserModel";
import { apiClient } from "../api";

export interface UpdateUserProfilePayload {
    name: string;
    bioTagline: string;
    gender: 'Male' | 'Female' | 'Other';
    dob: string;
    profilePhoto?: File | any;
}

export interface UpdatePersonalInfoResponse {
    success:boolean;
    message:string;
    data:{
        user:UserModel;
        accountSetupStep:number;
    }
}

export interface UpdateDesignNichePayload {
    designNicheTags: string[];
}

export interface UpdateDesignNicheResponse {
    success: boolean;
    message: string;
    data: {
        user: UserModel;
        accountSetupStep: number;
    }
}

export interface CompleteSetupResponse {
  success: boolean;
  message: string;
  data: {
    user: UserModel;
    accountSetupStep: number;
  };
}



export interface SetupStatusResponse {
    success:boolean;
    message:string;
    data:{
        isAccountSetupComplete:boolean;
        accountSetupStep: number;
        user:{
            id: string;
            name?: string;
            email?: string;
            username?: string;
            profilePhoto?: string;
        }
    }
}

export interface EditProfilePayload {
    name?: string;
    bioTagline?: string;
    summary?: string;
    location?: string;
    gender?: 'Male' | 'Female' | 'Other';
    dob?: string;
    linkedIn?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    designNicheTags?: string[];
    profilePhoto?: {
        uri: string;
        type: string;
        fileName: string;
    };
}

export interface EditProfileResponse {
    success: boolean;
    message: string;
    data: {
        user: UserModel;
    }
}

export interface ExperiencePayload {
    position: string;
    organisation: string;
    startedIn: string;
    workedTill?: string;
    currentlyWorking: boolean;
    summary: string;
}

export interface ExperienceResponse {
    success: boolean;
    message: string;
    data: {
        user: {
            id: string;
            experience: any[];
        }
    }
}

// NEW: Education Interfaces
export interface EducationPayload {
    degree: string;
    stream: string;
    schoolOrCollege: string;
    startedIn: string;
    studiedTill?: string;
    currentlyStudying: boolean;
    summary: string;
}

export interface EducationResponse {
    success: boolean;
    message: string;
    data: {
        user: {
            id: string;
            education: any[];
        }
    }
}

export const userApi ={
    checkSetupStatus: async () : Promise<SetupStatusResponse> =>{
        const {data} = await apiClient.get('/user/status');
        return data ;
    },

    UpdatePersonalInfo: async (payload: UpdateUserProfilePayload): Promise<UpdatePersonalInfoResponse> =>{
        const formData = new FormData();

        formData.append('name' , payload.name);
        formData.append('bioTagline' , payload.bioTagline);
        formData.append('gender' , payload.gender);
        formData.append('dob' , payload.dob);
       if(payload.profilePhoto){
        formData.append('profilePhoto' ,{
        uri: payload.profilePhoto.uri,
        type: payload.profilePhoto.type || 'image/jpeg',
        name: payload.profilePhoto.fileName || 'profile.jpg',
        } as any)
       } 
       const {data} = await apiClient.post('/user/personal-info', formData , {
        headers:{
             'Content-Type': 'multipart/form-data',
        }
    });
    return data;
    },

    
     UpdateDesignNiche: async (payload: UpdateDesignNichePayload): Promise<UpdateDesignNicheResponse> => {
        const { data } = await apiClient.post('/user/design-niche', payload, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return data;
    },
    
     CompleteAccountSetup: async (): Promise<CompleteSetupResponse> => {
    const { data } = await apiClient.post("/user/complete");
    return data;
  },

   getProfile: async (): Promise<{ success: boolean; message: string; data: { user: UserModel } } > => {
    const { data } = await apiClient.get('/user/profile'); 
    return data;
  },

   editProfile: async (payload: EditProfilePayload): Promise<EditProfileResponse> => {
    const formData = new FormData();

    // Add all fields to FormData if they are provided
    if (payload.name !== undefined) formData.append('name', payload.name);
    if (payload.bioTagline !== undefined) formData.append('bioTagline', payload.bioTagline);
    if (payload.summary !== undefined) formData.append('summary', payload.summary);
    if (payload.location !== undefined) formData.append('location', payload.location);
    if (payload.gender !== undefined) formData.append('gender', payload.gender);
    if (payload.dob !== undefined) formData.append('dob', payload.dob);
    
    // Social links
    if (payload.linkedIn !== undefined) formData.append('linkedIn', payload.linkedIn);
    if (payload.facebook !== undefined) formData.append('facebook', payload.facebook);
    if (payload.twitter !== undefined) formData.append('twitter', payload.twitter);
    if (payload.instagram !== undefined) formData.append('instagram', payload.instagram);

    // Design niche tags - send as JSON string
    if (payload.designNicheTags !== undefined) {
      formData.append('designNicheTags', JSON.stringify(payload.designNicheTags));
    }

    // Profile photo
    if (payload.profilePhoto) {
      formData.append('profilePhoto', {
        uri: payload.profilePhoto.uri,
        type: payload.profilePhoto.type || 'image/jpeg',
        name: payload.profilePhoto.fileName || 'profile.jpg',
      } as any);
    }

    const { data } = await apiClient.put('/user/edit-profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    });
    
    return data;
  },
  getExperience: async (): Promise<ExperienceResponse> => {
    const { data } = await apiClient.get("/user/experience");
    return data;
  },

   addExperience: async (payload: ExperiencePayload): Promise<ExperienceResponse> => {
        const { data } = await apiClient.post('/user/experience', payload, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return data;
    },

    updateExperience: async (experienceId: string, payload: Partial<ExperiencePayload>): Promise<ExperienceResponse> => {
        const { data } = await apiClient.put(`/user/experience/${experienceId}`, payload, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return data;
    },

    deleteExperience: async (experienceId: string): Promise<ExperienceResponse> => {
        const { data } = await apiClient.delete(`/user/experience/${experienceId}`);
        return data;
    },

    // NEW: Education API Methods

      getEducation: async (): Promise<EducationResponse> => {
    const { data } = await apiClient.get("/user/education");
    return data;
  },

    addEducation: async (payload: EducationPayload): Promise<EducationResponse> => {
        const { data } = await apiClient.post('/user/add-education', payload, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return data;
    },

    updateEducation: async (educationId: string, payload: Partial<EducationPayload>): Promise<EducationResponse> => {
        const { data } = await apiClient.put(`/user/education/${educationId}`, payload, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return data;
    },

    deleteEducation: async (educationId: string): Promise<EducationResponse> => {
        const { data } = await apiClient.delete(`/user/education/${educationId}`);
        return data;
    }
}