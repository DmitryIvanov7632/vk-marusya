import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserData } from "../../schemes";

const savedData = localStorage.getItem('userData');

const initialState: { userData: UserData | null } = {
    userData: savedData ? JSON.parse(savedData) : null,
};
 
export const authSlice = createSlice({
    name: 'authorization',
    initialState,
    reducers: {
        setUserData: (state, action: PayloadAction<UserData | null>) => {
            state.userData = action.payload;
            localStorage.setItem('userData', JSON.stringify(action.payload));
        },
        deleteUserData: (state) => {
            state.userData = null;
            localStorage.removeItem('userData');
        },
    },
});

export const { setUserData, deleteUserData } = authSlice.actions;
