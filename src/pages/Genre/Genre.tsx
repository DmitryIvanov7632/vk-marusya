import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Skeleton from 'react-loading-skeleton';

import { GenreIcon } from "../../icons";

import { Button, Card, UserFriendlyNotice, Loader } from "../../shared";
import { useLazyGetBySearchParamQuery } from "../../api/appBackend/movie";
import { MovieData } from "../../schemes";
import 'react-loading-skeleton/dist/skeleton.css';
import styles from './Genre.module.scss';


export const Genre = () => {
    const MOVIES_PER_PAGE = 15;

    const [page, setPage] = useState(1);
    const [movies, setMovies] = useState<MovieData[]>([]);
    const [shownMovies, setShownMovies] = useState<MovieData[]>([]);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [isNoMoreMovies, setIsNoMoreMovies] = useState(false);

    const { t } = useTranslation(['interface']);
    const { t: tGenre } = useTranslation(['genres']);
    const { t: tErrors } = useTranslation(['errors']);
    
    const { genre } = useParams();
    const navigate = useNavigate();

    const [fetchMovies, { isLoading, isError }] = useLazyGetBySearchParamQuery();

    useEffect(() => {
        setIsFetchingMore(true);

        fetchMovies({
            count: MOVIES_PER_PAGE,
            page: page,
            genre: genre,
        }).unwrap().then((result) => {
            if(!result) {
                setIsNoMoreMovies(true);
                return;
            };
            setMovies(prev => {
                const prevIds = new Set(prev.map(movie => movie.id));
                const filteredMovies = result.filter(movie => !prevIds.has(movie.id));
                return [...prev, ...filteredMovies];
            });
        }).finally(() => {
            setIsFetchingMore(false);
        });
    }, [genre, page]);

    useEffect(() => {
        const newShownMovies = movies.slice(0, page * MOVIES_PER_PAGE)
        setShownMovies(newShownMovies)
    }, [movies]);

    if (!genre || (isError && page == 1)) return (
        <UserFriendlyNotice 
            errorType="fullscreen"
            message={tErrors('noticeMessage.getGenreError')}
            onClick={() => navigate('/genres')}
            onClickMessage={tErrors('noticeOnClickText.navigateToGenres')}
        />
    );

    if (isLoading && page == 1) {
        return <Skeleton count={MOVIES_PER_PAGE} height={336} />;
    };

    return (
        <div className={styles.genre}>
            <div onClick={() => navigate('/genres')} style={{ alignItems: 'center' }} className={styles.genre__title}>
                <GenreIcon />
                <h1 >{tGenre(genre)}</h1>
            </div>
            <div className={styles.genre__cards}>
                {shownMovies.map((movie) => (
                    <Card key={movie.id} id={movie.id} imgSrc={movie.posterUrl} showFavoriteIcon={true} />
                ))}
            </div>
            {isFetchingMore ? (
                <Loader />
            ) : (
                <Button
                    type="button"
                    text={t('genre.showMore')}
                    onClick={() => setPage(page + 1)}
                    disabled={isNoMoreMovies}
                    dopClassName="button_light"
                />
            )}
        </div>
    );
};
