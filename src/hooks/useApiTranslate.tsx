import { useState } from "react";
import { useSearchMoviesByNameMutation } from "../api/kinopoiskDev/kinopoiskDev";
import { useTranslateMutation } from "../api/libreTranslate/libretranslate";
import { TranslatedDataType } from "../types/app";

type ApiTranslateState = {
    translatedData: TranslatedDataType,
    isFirstError: boolean,
    isSecondError: boolean,
    isLoading: boolean
};

export const useApiTranslate = () => {
    const [ state, setState ] = useState<ApiTranslateState>({
        translatedData: {title: '' as string, plot: '' as string},
        isFirstError: false,
        isSecondError: false,
        isLoading: false
    });

    const [translateByKinopoiskDev] = useSearchMoviesByNameMutation();
    const [translateByLibretranslate] = useTranslateMutation();

    const useTranslateRequest = async (title: string, plot: string) => {
        setState(prev => ({ ...prev, isLoading: true}));

        try {
            await translateByKinopoiskDev({query: title}).unwrap().then((result) => {
                const translatedResult = result.docs[0]
                if (translatedResult && translatedResult.name && translatedResult.description) {
                    setState(prev => ({
                        ...prev,
                        translatedData: {
                            title: translatedResult.name!, plot: translatedResult.description!
                        },
                        isLoading: false,
                        isFirstError: false,
                        isSecondError: false
                    }))

                } else {
                    throw new Error('Error');
                };
            });

        } catch (error) {
            try {
                throw new Error('debug')
                const [titleResponse, plotResponse] = await Promise.all([
                    translateByLibretranslate({q: title}).unwrap(),
                    translateByLibretranslate({q: plot}).unwrap()
                ]);

                setState(prev => ({
                    ...prev,
                    translatedData: {
                        title: titleResponse.translatedText, plot: plotResponse.translatedText
                    },
                    isLoading: false,
                    isFirstError: true
                }));

            } catch (secondError) {
                setState(prev => ({
                    ...prev,
                    translatedData: {
                        title: title, plot: plot
                    },
                    isLoading: false,
                    isFirstError: false,
                    isSecondError: true
                }));
            };
        };
    };

    return {
        useTranslateRequest,
        translatedData: state.translatedData,
        isLoading: state.isLoading, 
        isFirstError: state.isFirstError, 
        isSecondError: state.isSecondError
    };
};