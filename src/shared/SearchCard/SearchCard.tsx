import { useNavigate } from "react-router-dom";
import { MovieMetaInfo } from "../MovieMetaInfo";
import { MovieData } from "../../schemes";
import styles from './SearchCard.module.scss';

interface SearchCardProps {
    data: MovieData,
    onCloseAndClear: () => void
};
  
export const SearchCard = ( {data, onCloseAndClear}: SearchCardProps) => {
    const navigate = useNavigate();

    return(
        <div className={styles.search__card} onClick={() => {
            onCloseAndClear();
            navigate(`/movie/${data.id}`);
        }}>
            <img className={styles.search__img} src={data.posterUrl} alt="" />
            <div>
                <MovieMetaInfo
                    tmdbRating={data.tmdbRating}
                    releaseDate={data.releaseDate}
                    genres={data.genres}
                    runtime={data.runtime}
                    isSearch={true}
                />
                <p className={styles.search__title}>{data.title}</p>
            </div>

        </div>
    );
};
