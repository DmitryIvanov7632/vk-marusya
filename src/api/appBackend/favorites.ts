import { createApi } from "@reduxjs/toolkit/query/react";
import { customBaseQuery } from "../customBaseQuery"; 
import { UserData, MovieData } from "../../schemes";

export const favoritesApi = createApi({
    reducerPath: 'favoritesApi',
    baseQuery: customBaseQuery,
    endpoints: (builder) => ({
        getFavorites: builder.query<MovieData[], void>({
            query: () => ({
                url: "/favorites",
                method: "GET",
            }),
        }),
        addFavorite: builder.mutation<UserData | string, string>({
            query: (movieId) => ({
                url: `/favorites`,
                method: "POST",
                body: { id: movieId },
            }),
        }),
        deleteFavorite: builder.mutation<UserData, number>({
            query: (movieId) => ({
                url: `/favorites/${movieId}`,
                method: "DELETE",
            }),
        }),
    }),
});

export const {
    useGetFavoritesQuery,
    useAddFavoriteMutation,
    useDeleteFavoriteMutation,
} = favoritesApi;