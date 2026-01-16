import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux";

import { Logo } from "../../icons";

import { Search } from "../";
import { Button } from "../../shared";
import { RootState } from '../../store/store';
import styles from './Header.module.scss';

export const Header = () => {
    const userData = useSelector((state: RootState) => state.authSlice.userData);

    const { t } = useTranslation(['interface']);
    const navigate = useNavigate();

    const handleAccountButton = () => {
        if (userData) {
            navigate('/account')
        } else {
            navigate('/auth', {
                state: {
                    backgroundLocation: {
                        pathname: location.pathname,
                        search: location.search,
                        hash: location.hash,
                    },
                },
            })
        };
    };

    return (
        <header className={styles.header}>
            <Link className={styles.header__} to={"/"}>
                <Logo  />
            </Link>
            <nav className={styles.header__nav}>
                <Link to={"/"}>{t('header.home')}</Link>
                <Link to={"/genres"}>{t('header.genres')}</Link>
            </nav>
            <Search />
            <Button
                type="button"
                text={userData ? userData.name : t('header.login')}
                onClick={handleAccountButton}
                dopClassName="header__button"
            />
        </header>
    );
};
