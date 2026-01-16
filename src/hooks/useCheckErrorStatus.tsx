import { useTranslation } from "react-i18next";

export const useCheckErrorStatus = (status: number) => {
    const { t } = useTranslation(['errors']);
    let newMessage = '';
    let newSuggestion = '';

    switch (status) {
        case 400:
            newMessage = t('serverError.badRequest');
            newSuggestion = t('serverError.badRequestSuggestion');
            break;
        case 401:
            newMessage = t('serverError.unauthorized');
            newSuggestion = t('serverError.unauthorizedSuggestion');
            break;
        case 403:
            newMessage = t('serverError.forbidden');
            newSuggestion = t('serverError.forbiddenSuggestion');
            break;
        case 404:
            newMessage = t('serverError.notFound');
            newSuggestion = t('serverError.notFoundSuggestion');
            break;
        case 405:
            newMessage = t('serverError.methodNotAllowed');
            newSuggestion = t('serverError.methodNotAllowedSuggestion');
            break;
        case 406:
            newMessage = t('serverError.notAcceptable');
            newSuggestion = t('serverError.notAcceptableSuggestion');
            break;
        case 408:
            newMessage = t('serverError.requestTimeout');
            newSuggestion = t('serverError.requestTimeoutSuggestion');
            break;
        case 429:
            newMessage = t('serverError.tooManyRequests');
            newSuggestion = t('serverError.tooManyRequestsSuggestion');
            break;
        case 500:
            newMessage = t('serverError.internalServerError');
            newSuggestion = t('serverError.internalServerErrorSuggestion');
            break;
        case 502:
            newMessage = t('serverError.badGateway');
            newSuggestion = t('serverError.badGatewaySuggestion');
            break;
        case 503:
            newMessage = t('serverError.serviceUnavailable');
            newSuggestion = t('serverError.serviceUnavailableSuggestion');
            break;
        case 301:
        case 302:
            newMessage = t('serverError.moved');
            newSuggestion = t('serverError.movedSuggestion');
            break;
        default:
            if (status >= 400 && status < 500) {
                newMessage = t('serverError.clientError');
                newSuggestion = t('serverError.clientErrorSuggestion');
            } else if (status >= 500 && status < 600) {
                newMessage = t('serverError.serverError');
                newSuggestion = t('serverError.serverErrorSuggestion');
            } else {
                newMessage = t('serverError.unknown');
            };
            break;
    };

    return { newMessage, newSuggestion };
};