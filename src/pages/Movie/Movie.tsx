import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

import { useGetByIdQuery } from "../../api/appBackend/movie";
import { Loader, UserFriendlyNotice } from "../../shared";
import { MovieInfo } from "../../widgets";
import { MovieData } from "../../schemes";

import styles from './Movie.module.scss';

export const Movie = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { t } = useTranslation(['interface']);
    const { t: tLang } = useTranslation(['languages']);
    const { t: tErrors } = useTranslation(['errors']);
    
    const { data, isLoading, isError } = useGetByIdQuery(Number(id));
    
    if (isLoading) return <Loader />

    if (!data || isError) return (
        <UserFriendlyNotice
            message={tErrors('noticeMessage.moveNotFound')}
            onClickMessage={tErrors('noticeOnClickText.navigateToHome')}
            onClick={() => navigate('/')}
        />
    );

    return (
        <>
        <MovieInfo data={data as MovieData} />
        <div className={styles.movie}>
            <h2 className={styles.movie__title}>{t('movie.aboutTheMovie')}</h2>
            <ul className={styles.movie__list}>
                <li className={styles.descr}>
                    <div className={styles.descr__container}>
                        <span>{t('movie.originalLanguage')}</span>
                        <span className={styles.descr__dots}></span>
                    </div>
                    <span>{tLang(data.language || t('movie.notData'))}</span>
                </li>
                <li className={styles.descr}>
                    <div className={styles.descr__container}>
                    <span>{t('movie.budget')}</span>
                    <span className={styles.descr__dots}></span>
                    </div>
                    <span>{data.budget || t('movie.notData')}</span>
                </li>
                <li className={styles.descr}>
                    <div className={styles.descr__container}>
                        <span>{t('movie.revenue')}</span>
                        <span className={styles.descr__dots}></span>
                    </div>
                    <span>{data.revenue || t('movie.notData')}</span>
                </li>
                <li className={styles.descr}>
                    <div className={styles.descr__container}>
                        <span>{t('movie.director')}</span>
                        <span className={styles.descr__dots}></span>
                    </div>
                    <span>{data.director || t('movie.notData')}</span>
                </li>
                <li className={styles.descr}>
                    <div className={styles.descr__container}>
                        <span>{t('movie.productionCompany')}</span>
                        <span className={styles.descr__dots}></span>
                    </div>
                    <span>{data.production || t('movie.notData')}</span>
                </li>
                <li className={styles.descr}>
                    <div className={styles.descr__container}>
                        <span>{t('movie.awards')}</span>
                        <span className={styles.descr__dots}></span>
                    </div>
                    <span>{data.awardsSummary || t('movie.notData')}</span>
                </li>
            </ul>
        </div>
        </>
    );
};
