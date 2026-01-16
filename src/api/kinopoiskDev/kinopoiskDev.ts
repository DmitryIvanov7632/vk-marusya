import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { 
    SearchMovieResponseDtoV1_4Data as SearchMovieResponse, 
    SearchMovieRequestDtoV1_4Data as SearchMovieRequest
} from "../../schemes";

const API_BASE_URL = import.meta.env.VITE_API_KINOPOISK_DEV_URL;
const API_KEY = import.meta.env.VITE_API_KEY_KINOPOISK_DEV;

export const kinopoiskDevApi = createApi({
    reducerPath: 'kinopoiskDevApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        headers: {
            "X-API-KEY": `${API_KEY}`,
        }
    }),
    endpoints: (builder) => ({
        searchMoviesByName: builder.mutation<SearchMovieResponse, SearchMovieRequest>({
            query: ({page, limit, query}: SearchMovieRequest) => ({
                url: '/movie/search',
                params: {
                    page,
                    limit,
                    query,
                }
            }),
        }),
    }),
});

export const {
    useSearchMoviesByNameMutation
} = kinopoiskDevApi;