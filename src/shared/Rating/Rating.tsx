import { IconRating } from '../../icons';
import styles from './Rating.module.scss';

type RatingModifier =
    | 'masterpieceMovie'
    | 'excellentMovie'
    | 'decentMovie'
    | 'poorMovie';

const ratingClasses: Record<RatingModifier, string> = {
    masterpieceMovie: styles.rating_yellow,
    excellentMovie: styles.rating_green,
    decentMovie: styles.rating_grey,
    poorMovie: styles.rating_red,
};

const getRatingModifier = (rating: number): RatingModifier => {
    if (rating > 8.5) return 'masterpieceMovie';
    if (rating > 7) return 'excellentMovie';
    if (rating >= 5) return 'decentMovie';
    return 'poorMovie';
};

export const Rating = ({
    rating,
    isSearch,
}: {
    rating: number;
    isSearch?: boolean;
}) => {
    const modifier = getRatingModifier(rating);
    const className = ratingClasses[modifier];
    const formattedRating = rating.toFixed(1).replace('.', ',');

    return (
        <div className={className}>
            <IconRating
                style={{ marginLeft: isSearch ? 8.25 : 12.39 }}
                width={isSearch ? 9.47 : 15.22}
                height={isSearch ? 9 : 14.47}
            />
            <span
                className={
                    isSearch ? styles.rating__item_search : styles.rating__item
                }
            >
                {formattedRating}
            </span>
        </div>
    );
};
