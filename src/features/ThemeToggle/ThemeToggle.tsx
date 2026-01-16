import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { setTheme } from '../../store/slices/globalSlices'
import { RootState } from '../../store/store';

export const ThemeToggle = () => {
    const dispatch = useDispatch();
    const theme = useSelector((state: RootState) => state.themeSlice.theme);
    const { t } = useTranslation(['interface']);

    return (
        <button onClick={() => {
            dispatch(setTheme(theme == 'light' ? 'dark' : 'light'))
        }}>
            {t('account.toggleTheme')}
        </button>
    );
};