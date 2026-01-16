import { useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { SettingsIcon, FavoriteAdd } from "../../icons";

import { Settings, Favorites } from "../../widgets";
import { RootState } from '../../store/store';
import styles from './Account.module.scss';

export const Account = () => {
  const userData = useSelector((state: RootState) => state.authSlice.userData);
  const { t } = useTranslation(['interface']);
  const [isFavorites, setIsFavorites] = useState(true);
  
  if (!userData) {
    return (
      <Navigate
        to="/auth"
        replace
        state={{
          backgroundLocation: {
            pathname: '/',
            search: '',
            hash: '',
          },
        }}
      />
    );
  };

  return (
    <div className={styles.account}>
      <h1 className={styles.account__title}>{t('account.myAccount')}</h1>
      <div className={styles.account__btns}>
        <button 
          className="flex" 
          onClick={() => setIsFavorites(true)} 
          disabled={isFavorites ? true : false}
        >
          <FavoriteAdd width={20} height={20} className="css__svg" />
          {t('account.favoriteMovies')}
        </button>
        <button 
            className="flex" 
            onClick={() => setIsFavorites(false)}
            disabled={!isFavorites ? true : false}
          >
          <SettingsIcon width={20} height={20} className="css__svg" />
          {t('account.accountSettings')}
        </button>
      </div>
      { isFavorites ? <Favorites /> : <Settings data={userData} /> }
    </div>
  );
};