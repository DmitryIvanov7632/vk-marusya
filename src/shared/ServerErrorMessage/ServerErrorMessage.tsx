import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

import { AuthClose } from '../../icons';

import { useCheckErrorStatus } from '../../hooks/useCheckErrorStatus';
import { ServerError, SerializedError } from '../../types/errors';
import styles from './ServerErrorMessage.module.scss';

interface ServerErrorMessageProps {
    error: ServerError | SerializedError;
    onClose: () => void;
};

export const ServerErrorMessage: React.FC<ServerErrorMessageProps> = ({ error, onClose }) => {
    const { t } = useTranslation(['errors']);
    const navigate = useNavigate();
    const location = useLocation();

    let message = t('serverError.defaultMessage');
    let suggestion = t('serverError.clientErrorSuggestion');
    let bodyMessage = null;

    const errorStatus = 'status' in error ? error.status : null;

    useEffect(() => {
        if (errorStatus == 401) {
            navigate('/auth', {
                state: {
                    backgroundLocation: {
                        pathname: location.pathname,
                        search: location.search,
                        hash: location.hash,
                    },
                },
            });
        };
    }, [errorStatus]);

    if (('status' in error)) {
        bodyMessage = error.body && error.body.trim() ? error.body : null;

        const { newMessage, newSuggestion } = useCheckErrorStatus(error.status);
        message = newMessage;
        suggestion = newSuggestion;
    };

    const errorMessage = !errorStatus ? error.message || message : message;
    const errorDetails = 'name' in error ? error?.name || null : bodyMessage;

    return (
        <div className="flex dir_col">
            <div className="flex">
                <h3>{t('errorName') + errorStatus + ' : ' + errorMessage}</h3>
                <button
                    className="__resetAll"
                    onClick={() => onClose()}
                >
                    <AuthClose width={20} height={20} className="css__svg" />
                </button>
            </div>
            <p>{suggestion}</p>
            {errorDetails && <p>{errorDetails}</p>}
        </div>
    );
};
