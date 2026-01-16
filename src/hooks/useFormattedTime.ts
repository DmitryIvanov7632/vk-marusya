import { useTranslation } from 'react-i18next';

export function useFormattedTime(totalMinutes: number) {
    const { t } = useTranslation('common');

    const hours = t('hour', { count: Math.floor(totalMinutes / 60) });
    const minutes = t('minute', { count: totalMinutes % 60 });

    return `${hours} ${minutes}`;
};
