import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";

import { useAddFavoriteMutation, useDeleteFavoriteMutation } from "../api/appBackend/favorites";
import { addFavorite, removeFavorite } from '../store/slices/FavoritesSlice'
import { RootState } from '../store/store';

export const useFavoriteHook = () => {
    const dispatch = useDispatch();
    const favorites = useSelector((state: RootState) => state.favoritesSlice.favorites);

    const [addFavoriteApi, {isError: isAddError, isLoading: isAddLoading }] = useAddFavoriteMutation();
    const [deleteFavoriteApi, {isError: isDeleteError, isLoading: isDeleteLoading }] = useDeleteFavoriteMutation();

    const handleAddFavorite = async (movieId: string) => {
        try {
            await addFavoriteApi(movieId).unwrap();
            dispatch(addFavorite(movieId));
            return true;
        } catch (error) {
            console.error(error);
            return false;
        };
    };

    const handleDeleteFavorite = async (movieId: string) => {
        try {
            await deleteFavoriteApi(Number(movieId));
            dispatch(removeFavorite(movieId));
            return true;
        } catch (error) {
            console.error(error);
            return false;
        };
    };

    const isFavorite = useCallback((movieId: string) => {
        return favorites.includes(movieId);
    }, [favorites]);

    return { 
        handleAddFavorite, 
        isAddError, 
        isAddLoading, 
        handleDeleteFavorite, 
        isDeleteError, 
        isDeleteLoading,
        isFavorite
    };
};
