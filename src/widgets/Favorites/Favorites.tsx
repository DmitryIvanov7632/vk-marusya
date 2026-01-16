import { AuthClose } from "../../icons";
import { useGetFavoritesQuery } from "../../api/appBackend/favorites";
import { useFavoriteHook } from "../../hooks/useFavorite";
import { Loader, Card } from "../../shared";
import styles from './Favorites.module.scss';

export const Favorites = () => {
    const { data, isLoading } = useGetFavoritesQuery();
    const { handleDeleteFavorite } = useFavoriteHook();

    return (
        <div>
        {isLoading ? (
            <Loader />
        ) : (
            <div className={styles.favorites}>
                {data?.map((movie) => (
                    <Card id={movie.id} key={movie.id} imgSrc={movie.posterUrl}>
                        <button className={styles.favorite__btn} onClick={() => handleDeleteFavorite(String(movie.id))}>
                            <AuthClose width={12.73} height={12.73} className="css__svg" />
                        </button>
                    </Card>
                ))}
            </div>
        )}
        </div>
    );
};