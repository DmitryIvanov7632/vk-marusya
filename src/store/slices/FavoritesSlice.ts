import { createSlice, PayloadAction } from "@reduxjs/toolkit";


const savedFavorites = localStorage.getItem("favorites");

const initialState: { favorites: string[] } = {
    favorites: savedFavorites ? JSON.parse(savedFavorites) : [],
};

export const favoritesSlice = createSlice({
    name: "favorites",
    initialState,
    reducers: {
        setFavorites: (state, action: PayloadAction<string[]>) => {
            state.favorites = action.payload;
            localStorage.setItem("favorites", JSON.stringify(state.favorites));
        },
        addFavorite: (state, action: PayloadAction<string>) => {
            if (!state.favorites.includes(action.payload)) {
                state.favorites.push(action.payload);
                localStorage.setItem("favorites", JSON.stringify(state.favorites));
            }
        },
        removeFavorite: (state, action: PayloadAction<string>) => {
            state.favorites = state.favorites.filter(id => id !== action.payload);
            localStorage.setItem("favorites", JSON.stringify(state.favorites));
        },
        clearFavorites: (state) => {
            state.favorites = [];
            localStorage.removeItem("favorites");
        }
    },
});

export const {
    setFavorites,
    addFavorite,
    removeFavorite,
    clearFavorites
} = favoritesSlice.actions;

