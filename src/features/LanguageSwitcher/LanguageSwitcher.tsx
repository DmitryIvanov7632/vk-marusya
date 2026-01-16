import { useDispatch, useSelector } from 'react-redux'; 
import { useTranslation } from 'react-i18next';

import { setLanguage } from '../../store/slices/globalSlices';
import { useHtmlLang } from '../../hooks/useSetHtmlLang';
import { RootState } from '../../store/store';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const language  = useSelector((state: RootState) => state.languageSlice.language);
  const dispatch = useDispatch();
  const setHtmlLang  = useHtmlLang();

  const toggleLanguage = () => {
    const newLang = language === 'ru' ? 'en' : 'ru';
    
    i18n.changeLanguage(newLang);
    dispatch(setLanguage(newLang));
    setHtmlLang(newLang);
  };

  return (
    <button className='NC__button_true' onClick={toggleLanguage}>
      {i18n.language === 'ru' ? 'Switch to English' : 'Переключить на русский'}
    </button>
  );
};
