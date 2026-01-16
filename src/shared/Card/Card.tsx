import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FavorAdded } from "../../icons";
import { useFavoriteHook } from "../../hooks/useFavorite";
import styles from './Card.module.scss';

interface CardProps {
    id: number,
    imgSrc: string,
    children?: React.ReactNode,
    title?: string,
    showFavoriteIcon? : boolean,
};

export const Card = ( data: CardProps) => {
    const { t } = useTranslation(['interface']);
    const navigate = useNavigate();
    const { isFavorite } = useFavoriteHook();

    return (
        <div className={styles.card} onClick={() => navigate(`/movie/${data.id}`)}>
            {data.children && data.children}
            <img src={data.imgSrc} className={styles.card__img}  alt={data.title || t('card.moviePoster')}/>
            {data.showFavoriteIcon && isFavorite(String(data.id)) && <FavorAdded className={styles.card__favorIcon} />}
        </div>
    );
};
