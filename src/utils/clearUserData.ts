import { deleteUserData } from "../store/slices/AuthSlice";
import { clearFavorites } from "../store/slices/FavoritesSlice";
import { store } from "../store/store";

export const clearUserData = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('loginData');
    localStorage.removeItem('favorites');

    store.dispatch(clearFavorites());
    store.dispatch(deleteUserData());
};