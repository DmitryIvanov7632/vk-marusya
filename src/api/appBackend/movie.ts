import { createApi } from "@reduxjs/toolkit/query/react";
import { MovieData, SearchMovieData } from "../../schemes";
import { customBaseQuery } from "../customBaseQuery";

export const moviesApi = createApi({
    reducerPath: 'moviesApi',
    baseQuery: customBaseQuery,
    endpoints: (builder) => ({
        getBySearchParam: builder.query<MovieData[], SearchMovieData>({
            query: ({ count, page, title, genre}: SearchMovieData) => ({
                url: '/movie',
                method: 'GET',
                params: {
                    count, page, title, genre
                },
            }),
        }),
        getTopTen: builder.query<MovieData[], void>({
            query: () => ({
                url: '/movie/top10',
                method: 'GET',
            }),
        }),
        getGenres: builder.query<[string], void>({
            query: () => ({
                url: '/movie/genres',
                method: 'GET',
            }),
        }),
        getById: builder.query<MovieData, number>({
            query: (movieId) => ({
                url: `/movie/${movieId}`,
                method: 'GET',
            }),
        }),
        getRandom: builder.query<MovieData, void>({
            query: () => ({
                url: '/movie/random',
                method: 'GET',
            }),
        }),
    }),
});

export const {
    useLazyGetBySearchParamQuery,
    useGetBySearchParamQuery,
    useGetTopTenQuery,
    useGetGenresQuery,
    useGetByIdQuery,
    useGetRandomQuery,
} = moviesApi;