import { useTranslation } from "react-i18next";
import { MovieRefetch } from "../../icons";
import { MovieInfo } from "../../widgets";
import { Loader, Button, Card, UserFriendlyNotice } from "../../shared";
import { useGetRandomQuery, useGetTopTenQuery } from "../../api/appBackend/movie";
import styles from './Home.module.scss';

export const Home = () => {
    const { t } = useTranslation(['interface']);
    const { t: tErrors } = useTranslation(['errors']);

    const { 
        data: randomMovieData, 
        isLoading: randomLoading, 
        isError: randomError,
        refetch: randomRefetch 
    } = useGetRandomQuery();
    const { 
        data: topTenMoviesData, 
        isLoading: topTenLoading, 
        isError: topTenError,
        refetch: topTenRefetch 
    } = useGetTopTenQuery();

    let randomMovieBlock;
    let topTenMovieBlock;

    if (randomLoading) {
        randomMovieBlock = <Loader />
    } else if (randomError || !randomMovieData) {
        randomMovieBlock = (
            <UserFriendlyNotice
                message={tErrors('noticeMessage.randomMovieError')}
                onClickMessage={tErrors('noticeOnClickText.tryAgain')}
                onClick={() => randomRefetch()}
            />
        );
    } else {
        randomMovieBlock = (
            <MovieInfo
                data={randomMovieData}
                children={
                    <Button
                        type="button"
                        onClick={() => randomRefetch()}
                        children={ <MovieRefetch />}
                    />
                }
            />
        );
    };

    if (topTenLoading) {
        topTenMovieBlock = <Loader />
    } else if (topTenError || !topTenMoviesData) {
        topTenMovieBlock = (
            <UserFriendlyNotice
                message={tErrors('noticeMessage.topTenMovieError')}
                onClickMessage={tErrors('noticeOnClickText.tryAgain')}
                onClick={() => topTenRefetch()}
            />
        );
    } else {
        topTenMovieBlock = (
            topTenMoviesData?.map((movie, index) => (
                <Card 
                    key={movie.id} 
                    id={movie.id} 
                    imgSrc={movie.posterUrl} 
                    showFavoriteIcon={true}
                >
                    <div className={styles.topTen__number}>{index + 1}</div>
                </Card>
            ))
        );
    };

    return (
        <>
            {randomMovieBlock}
            <div className={styles.topTen}>
                <h2 className={styles.topTen__title}>{t('topTen.topTenMovies')}</h2>
                <div className={styles.topTen__cards}>
                    {topTenMovieBlock}
                </div>
            </div>
        </>
    );
};