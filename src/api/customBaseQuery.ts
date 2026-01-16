import type { FetchArgs } from '@reduxjs/toolkit/query';
import { BaseQueryFn } from '@reduxjs/toolkit/query';
import { addError } from '../store/slices/ServerErrorSlice';

export interface CustomError {
    status: number
    message: string
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const customBaseQuery: BaseQueryFn<FetchArgs, unknown, CustomError> = async (
    { url, method, body, headers }: any,
    _api,
    _extraOptions
) => {
    try {
        const response = await fetch(API_BASE_URL + url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...headers,
            },
            body: body ? JSON.stringify(body) : undefined,
            credentials: 'include',
        });

        if (!response.ok) {
            if (response.status == 401 && url.startsWith('/favorites') && method == 'POST') {
                localStorage.setItem('pendingAddFavorite', body.id)
            };

            const errorBody = await response.text()
            _api.dispatch(
                addError({
                    id: Date.now(),
                    error: {
                        status: response.status,
                        message: errorBody || 'Unknown error',
                    },
                }),
            );
        };
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: { status: 500, message: 'Unknown error' } };
    };
};
