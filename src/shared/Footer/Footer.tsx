import { FooterOk,
    FooterTelegram,
    FooterVk,
    FooterYoutube
 } from '../../icons';
import styles from './Footer.module.scss';

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <a href="#"><FooterOk width={36} height={36} className="css__svg" /></a>
            <a href="#"><FooterTelegram width={36} height={36} className="css__svg" /></a>
            <a href="#"><FooterVk width={36} height={36} className="css__svg" /></a>
            <a href="#"><FooterYoutube width={36} height={36} className="css__svg" /></a>
        </footer>
    )
};