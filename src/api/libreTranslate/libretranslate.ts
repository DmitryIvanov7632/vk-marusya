import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { TranslateTextData, TranslatedTextData } from "../../schemes";

const API_TRANSLATE_URL = import.meta.env.VITE_API_LIBRE_TRANSLATE_URL;

export const translateApi = createApi({
    reducerPath: 'translateApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_TRANSLATE_URL,
    }),
    endpoints: (builder) => ({
        translate: builder.mutation<TranslatedTextData, TranslateTextData>({
            query: (body) => ({
                url: '/translate',
                method: 'POST',
                body
            }),
        }),
    }),
});

export const { useTranslateMutation } = translateApi;