import { useTranslation } from "react-i18next";

import { SettingsEmail } from "../../icons";
import { useLogoutMutation } from "../../api/appBackend/auth";
import { clearUserData } from '../../utils/clearUserData';
import { LanguageSwitcher } from "../../features/LanguageSwitcher/LanguageSwitcher";
import { ThemeToggle } from "../../features/ThemeToggle/ThemeToggle";
import { Button, UserFriendlyNotice } from "../../shared";

import { UserData } from "../../schemes";
import styles from './Settings.module.scss';

interface SettingsProps {
    data: UserData;
};

export const Settings = ({data}: SettingsProps) => {
    const { t } = useTranslation(['interface']);
    const { t: tError } = useTranslation(['errors']);
    const [logout, {isLoading, isError}] = useLogoutMutation();

    const logoutUser = async () => {
        try {
            await logout().unwrap();
            clearUserData();
        } catch (error) {
            console.error(error);
        };
    };

    return (
        <div className={styles.settings}>
            <div className={styles.userData}>
                <div className={styles.userData__avatar}>
                    {data.name.slice(0, 1).toUpperCase() + data.surname.slice(0, 1).toUpperCase()}
                </div>
                <div>
                    <p className={styles.userData__descr}>{t('account.fullName')}</p>
                    <p className={styles.userData__data}>{data.name + " " + data.surname}</p>
                </div>
            </div>
            <div className={styles.userData}>
                <div className={styles.userData__avatar}>
                    <SettingsEmail width={22} height={18} />
                </div>
                <div>
                    <p className={styles.userData__descr}>{t('account.email')}</p>
                    <p className={styles.userData__data}>{data.email}</p>
                </div>
            </div>
            <div className={styles.settings__btns}>
                <LanguageSwitcher />
                <ThemeToggle />
                <Button 
                    type="button"
                    text={t('account.logout')}
                    disabled={isLoading}
                    onClick={() => {logoutUser()}}
                />
            </div>
            {isError && (
                <UserFriendlyNotice 
                    message={tError('noticeMessage.logoutError')}
                />
            )}
        </div>
    );
};