import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { TrailerClose } from "../../icons";
import { Loader, UserFriendlyNotice } from "../../shared";
import styles from './TrailerModal.module.scss';

type TrailerModalProps = {
    trailerId: string | null,
    title:string,
    onClose: () => void
};

export const TrailerModal = ({trailerId, title, onClose}: TrailerModalProps) => {
    const [ isLoading, setIsLoading ] = useState(true);

    const { t } = useTranslation(['interface']);
    const { t: tErrors } = useTranslation(['errors']);

    const dialogRef = useRef<HTMLDialogElement | null>(null);

    const handleSearchOnYouTube = (title: string) => {
        const query = encodeURIComponent(`${title} ${t('movieInfo.trailer')}`);

        window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
    };

    const handleOutsideClick = useCallback((e: MouseEvent) => {
        if (dialogRef.current && e.target === dialogRef.current) {
            onClose();
        };
    }, [onClose]);

    useEffect(() => {
        if (dialogRef.current && !dialogRef.current.open) {
            dialogRef.current.showModal();
        }
        dialogRef.current?.addEventListener("mouseup", handleOutsideClick);

        return () => dialogRef.current?.removeEventListener("mouseup", handleOutsideClick);
    }, [handleOutsideClick]);

    if (!trailerId) {
        return <UserFriendlyNotice 
            message={tErrors('noticeMessage.getTrailerError')}
            onClickMessage={tErrors('noticeOnClickText.searchOnYouTube')} 
            onClick={() => handleSearchOnYouTube(title)} 
        />
    };

    return (
        <dialog className={styles.trailer} ref={dialogRef} >
            <div className={styles.trailer__container}>
                <button className={styles.trailer__btn} onClick={onClose}>
                    <TrailerClose />
                </button>
                    {isLoading && <Loader />}
                    <iframe 
                    style={{display: isLoading ? "none" : "block", border: "none"}}
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${trailerId}?autoplay=1`} 
                    title={title}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    onLoad={() => setIsLoading(false)}
                />
            </div>
        </dialog>
    );
};