import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDebounce } from 'use-debounce';

import { IconSearch, IconSearchClose } from '../../icons';

import { useLazyGetBySearchParamQuery } from '../../api/appBackend/movie';
import { Loader, SearchCard } from '../../shared';
import { MovieData } from '../../schemes';
import styles from './Search.module.scss';

export const Search = () => {
    const [inputValue, setInputValue] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const [_, setSearchParams] = useSearchParams();
    const [debounced] = useDebounce(inputValue, 300);
    const { t } = useTranslation(['interface']);

    const [trigger, { data = [], isFetching }] = useLazyGetBySearchParamQuery();

    useEffect(() => {
        if (debounced.trim()) {
            trigger({ count: 5, page: 1, title: debounced });
            setIsOpen(true);
            setSearchParams({ search: debounced });
        } else {
            setIsOpen(false);
            setSearchParams({});
        }
    }, [debounced]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            };
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const clearAndClose = () => {
        setInputValue('');
        setIsOpen(false);
        setSearchParams({});
    };

    return (
        <div className={styles.search} ref={containerRef}>
            <div className={styles.search__input_wrapper} >
                <IconSearch className={styles.search__icon} />
                <input
                    id='search'
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={t('header.search')}
                    className={styles.search__input}
                />
                {inputValue && (
                    <button onClick={clearAndClose} className={styles.search__clearIcon}>
                        <IconSearchClose width={20} height={20} />
                    </button>
                )}
            </div>
            {isOpen && (
                <div className={styles.search__results}>
                    {isFetching ? (
                        <Loader />
                    ) : data.length === 0 ? (
                        <div className={styles.search__empty}>{t('search.noSearchResults')}</div>
                    ) : (
                        data.slice(0, 5).map((movie: MovieData) => {
                            return( <SearchCard key={movie.id} data={movie} onCloseAndClear={clearAndClose} />)
                        })
                    )}
                </div>
            )}
        </div>
    );
};