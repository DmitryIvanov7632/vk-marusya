import { configureStore } from '@reduxjs/toolkit';
import {  } from './slices/globalSlices'
import { authApi } from '../api/appBackend/auth';
import { moviesApi } from '../api/appBackend/movie';
import { favoritesApi } from '../api/appBackend/favorites';
import { translateApi } from '../api/libreTranslate/libretranslate';
import { authSlice } from './slices/AuthSlice'
import { languageSlice, themeSlice } from './slices/globalSlices';
import { favoritesSlice } from './slices/FavoritesSlice';
import { ServerErrorSlice } from './slices/ServerErrorSlice';
import { authMiddleware } from './middlewares/authMiddleware';
import { kinopoiskDevApi } from '../api/kinopoiskDev/kinopoiskDev';

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [moviesApi.reducerPath]: moviesApi.reducer,
    [favoritesApi.reducerPath]: favoritesApi.reducer,
    [translateApi.reducerPath]: translateApi.reducer,
    [kinopoiskDevApi.reducerPath]: kinopoiskDevApi.reducer,
    authSlice: authSlice.reducer,
    languageSlice: languageSlice.reducer,
    themeSlice: themeSlice.reducer,
    favoritesSlice: favoritesSlice.reducer,
    ServerErrorSlice: ServerErrorSlice.reducer
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(
      authApi.middleware, 
      moviesApi.middleware, 
      favoritesApi.middleware,
      translateApi.middleware,
      authMiddleware,
      kinopoiskDevApi.middleware,
    ),
});


export type RootState = ReturnType<typeof store.getState> 
export type AppDispatch = typeof store.dispatch 

