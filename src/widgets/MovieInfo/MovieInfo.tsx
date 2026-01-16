import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { FavoriteAdd, FavorAdded } from "../../icons";

import { useFavoriteHook } from "../../hooks/useFavorite";
import { useApiTranslate } from "../../hooks/useApiTranslate";
import { TrailerModal } from "../TrailerModal/TrailerModal";
import { Button, UserFriendlyNotice, Loader, MovieMetaInfo } from "../../shared";
import { RootState } from "../../store/store";
import { MovieData } from "../../schemes";
import styles from './MovieInfo.module.scss';

interface MovieInfoProps {
    data: MovieData;
    children?: React.ReactNode;
};

export const MovieInfo = ({data, children}: MovieInfoProps) => {
    const [ isAddToFavorite, setIsAddToFavorite ] = useState(false);
    const [ triggerTranslateRefetch, setTriggerTranslateRefetch ] = useState(false);
    const [ showTrailerModal, setShowTrailerModal ] = useState(false);

    const { t } = useTranslation(['interface']); 
    const { t: tErrors } = useTranslation(['errors']);

    const language  = useSelector((state: RootState) => state.languageSlice.language);

    const navigate = useNavigate();

    const { 
        handleAddFavorite, 
        isAddError, 
        isAddLoading, 
        handleDeleteFavorite, 
        isDeleteError, 
        isDeleteLoading,
        isFavorite
    } = useFavoriteHook();
    const { 
        useTranslateRequest,
        translatedData,
        isLoading, 
        isFirstError, 
        isSecondError,
    } = useApiTranslate();

    useEffect(() => {
        setIsAddToFavorite(isFavorite(String(data.id)))
    }, [data.id]);

    useEffect(() => {
        language === 'ru' && useTranslateRequest(data.title, data.plot);
    }, [triggerTranslateRefetch, data.id]);

    const closeTrailerModal = () => setShowTrailerModal(false);

    const handleFavoriteToggle = async (id: number) => {
        try {
            if (isAddToFavorite) {
                const delResult = await handleDeleteFavorite(String(id));
                delResult && setIsAddToFavorite(false);
            } else {
                const addResult = await handleAddFavorite(String(id));
                addResult && setIsAddToFavorite(true);
            }
        } catch (error) {
            console.error(error);
        };
    };

    return (
        <div className={styles.movieInfo}>
            <div className={styles.movieInfo__textContent}>
                <MovieMetaInfo
                    tmdbRating={data.tmdbRating}
                    releaseDate={data.releaseDate}
                    genres={data.genres}
                    runtime={data.runtime}
                />
                <>
                    {language == 'ru' ? (
                        isLoading ? (
                            <Loader />
                        ) : (
                            <>
                                <h1 className={styles.movieInfo__title}>{translatedData.title}</h1>
                                <h2 className={styles.movieInfo__descr}>{translatedData.plot}</h2>
                            </>
                        )
                    ) : (
                        <>
                            <h1 className={styles.movieInfo__title}>{data.title}</h1>
                            <h2 className={styles.movieInfo__descr}>{data.plot}</h2>
                        </>
                    )}
                </>
                <div className={styles.movieInfo__btns}>
                    <Button
                        type="button"
                        text={t('movieInfo.trailer')}
                        onClick={() => {setShowTrailerModal(true)}}
                        dopClassName={"button_light"}
                    />
                    {showTrailerModal && (
                        <TrailerModal
                            trailerId={data.trailerYouTubeId}
                            title={translatedData.title || data.title}
                            onClose={closeTrailerModal}
                        />
                    )}
                    {children && (
                        <Button
                            type="button"
                            text={t('movieInfo.movieDetails')}
                            onClick={() => navigate(`/movie/${data.id}`)}
                        />
                    )}
                    <Button
                        type="button"
                        onClick={() => {
                            handleFavoriteToggle(data.id)
                        }}
                        disabled={isAddLoading || isDeleteLoading}
                    >
                    {isAddToFavorite ? <FavorAdded /> : <FavoriteAdd />}
                    </Button>
                    {children}
                </div>
                {(isAddError || isDeleteError) && <UserFriendlyNotice
                    message={tErrors('noticeMessage.addDelFavoriteError')} 
                />}
                {isFirstError || isSecondError && <UserFriendlyNotice
                    message={
                        isFirstError
                            ? tErrors('noticeMessage.translateErrorFirstLevel')
                            : tErrors('noticeMessage.translateErrorSecondLevel')
                    }
                    onClickMessage={tErrors('noticeOnClickText.tryAgain')}
                    onClick={() => {
                        setTriggerTranslateRefetch(!triggerTranslateRefetch)
                    }}
                />}
            </div>
            <img className={styles.movieInfo__img} src={data.backdropUrl} alt={data.title} />
        </div>
    )
};  