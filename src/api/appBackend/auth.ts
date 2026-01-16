import { createApi } from "@reduxjs/toolkit/query/react";
import { customBaseQuery } from "../customBaseQuery"; 
import { encryptData } from "../../utils/encrypt";
import { favoritesApi } from "./favorites";
import { setUserData } from "../../store/slices/AuthSlice";
import { setFavorites } from "../../store/slices/FavoritesSlice";
import { removeAllErrors } from "../../store/slices/ServerErrorSlice";
import { UserData, LoginUserData, RegisterUserData } from "../../schemes";

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: customBaseQuery,
    endpoints: (builder) => ({
        register: builder.mutation<boolean, RegisterUserData>({
            query: (body) => ({
                url: "/user",
                method: "POST",
                body
            }),
            onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
                try {
                    await queryFulfilled;
                    await dispatch(
                        authApi.endpoints.login.initiate({email: arg.email, password: arg.password})
                    ).unwrap();
                } catch (error) {
                    console.log(error);
                };
            },
        }),
        login: builder.mutation<boolean, LoginUserData>({
            query: (body) => ({
                url: "/auth/login",
                method: "POST",
                body
            }),
            onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
                try {
                    await queryFulfilled;
                    dispatch(removeAllErrors())
                    localStorage.setItem('loginData', encryptData(arg));

                    const pendingAddFavorite = localStorage.getItem('pendingAddFavorite');
                    if (pendingAddFavorite) {
                        const result = await dispatch(
                            favoritesApi.endpoints.addFavorite.initiate(pendingAddFavorite)
                        ).unwrap().catch((error) => {
                            console.error(error);
                        })
                        if (result) localStorage.removeItem('pendingAddFavorite');
                    };
                    const result = await dispatch(
                        authApi.endpoints.userProfile.initiate()
                    ).unwrap()
                    result && dispatch(setUserData(result));
                    result?.favorites && dispatch(setFavorites(result.favorites));
                } catch (error) {
                    console.error(error)
                };
            },
        }),
        logout: builder.mutation<boolean | string, void>({
            query: () => ({
                url: "/auth/logout",
                method: "GET",
            }),
        }),
        userProfile: builder.query<UserData, void>({
            query: () => ({
                url: "/profile",
                method: "GET",
            }),
        }),
    }),
});

export const {
    useRegisterMutation,
    useLoginMutation,
    useLogoutMutation,
    useUserProfileQuery,
} = authApi;