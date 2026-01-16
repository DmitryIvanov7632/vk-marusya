import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetGenresQuery } from '../../api/appBackend/movie';
import styles from './Genres.module.scss';

export const Genres = () => {
    const { t } = useTranslation(['interface']);
    const { t: tGenres } = useTranslation(['genres']);

    const navigate = useNavigate();
    const GenresQuery = useGetGenresQuery();

    return (
        <div className={styles.genres}>
            <h1 className={styles.genres__title}>{t('genres.movieGenres')}</h1>
            <div className={styles.genres__cards}>
                {GenresQuery.data?.map((genre) => {
                    const imageUrl = new URL(
                        `../../assets/img/genres/${genre}.webp`,
                        import.meta.url
                    ).href;

                    return (
                        <div
                            key={genre}
                            className={styles.genres__card}
                            style={{ backgroundImage: `url(${imageUrl})` }}
                            onClick={() => navigate(`/genre/${genre}`)}
                        >
                            <div className={styles.genres__descr}>
                                {tGenres(genre)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
