import { ThunkDispatch } from "@reduxjs/toolkit";
import { addError } from "../slices/ServerErrorSlice";
import { authApi } from "../../api/appBackend/auth";
import { RootState } from "../store";
import i18n from "../../i18n";
import { decryptData } from "../../utils/encrypt";
import { clearUserData } from "../../utils/clearUserData";

export const authMiddleware = (store: any) => (next: any) => (action: any) => {
    const dispatch = store.dispatch as ThunkDispatch<RootState, any, any>;
    const actionTest = addError.match(action) ? action.payload.error : null;
    const savedLoginData = localStorage.getItem('loginData');
    
    if (actionTest && "status" in actionTest && actionTest.status == 401) {
        const clearWithError = () => {
            clearUserData();
            dispatch(addError({
                id: Date.now(),
                error: {
                    status: 401,
                    body: i18n.t('noticeMessage.UserDataRemoved', {ns: 'errors'}),
                },
            }));
            return;
        };

        if (savedLoginData) {
            const loginData = decryptData(savedLoginData);
            dispatch(authApi.endpoints.login.initiate({
                email: loginData.email,
                password: loginData.password,
            })).unwrap().catch(() => {
            clearWithError()
            return
            });
            return
        } else if (localStorage.getItem("userData") || localStorage.getItem("favorites")) {
            clearWithError();
            return
        };
        console.log('next(action)')
    };
    return next(action);
};