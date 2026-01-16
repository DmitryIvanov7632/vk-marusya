import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Layout } from './widgets';
import { Home, Genres, Genre, Movie, Account, AuthModal } from './pages';
import { RootState } from './store/store';

import './index.scss';

export const App = () => {
    const location = useLocation();

    const state = location.state as {
        backgroundLocation?: {
            pathname: string;
            search?: string;
            hash?: string;
        };
    };
    const theme = useSelector((state: RootState) => state.themeSlice.theme);

    const isAuthModal = location.pathname === '/auth';

    useEffect(() => {
        document.body.className = theme;
    }, [theme]);

    return (
        <>
            <Routes location={state?.backgroundLocation || location}>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="/genres" element={<Genres />} />
                    <Route path="/genre/:genre" element={<Genre />} />
                    <Route path="/movie/:id" element={<Movie />} />
                    <Route path="/account" element={<Account />} />
                </Route>
            </Routes>
            {state?.backgroundLocation && isAuthModal && <AuthModal />}
        </>
    );
};
