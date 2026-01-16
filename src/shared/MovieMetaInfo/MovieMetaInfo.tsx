import { useTranslation } from "react-i18next";
import { Rating } from "../Rating";
import { useFormattedTime } from "../../hooks/useFormattedTime";
import styles from './MovieMetaInfo.module.scss';

interface MovieMetaInfoProps {
    tmdbRating: number,
    releaseDate: string,
    genres: string[],
    runtime: number,
    isSearch?: boolean,
};

export const MovieMetaInfo = ({ tmdbRating, releaseDate, genres, runtime, isSearch }: MovieMetaInfoProps) => {
    const { t } = useTranslation(['genres']);
    
    return(
        <div className={isSearch ? styles.search__movieMetaInfo : styles.movieMetaInfo}>
            <Rating rating={tmdbRating} isSearch={isSearch} />
            <p>{releaseDate.slice(0, 4)}</p>
            <p>{genres.map((genre) => t(`${genre}`).toLowerCase()).join(', ')}</p>
            <p>{useFormattedTime(runtime)}</p>
        </div>
    );
};