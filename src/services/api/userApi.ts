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
}