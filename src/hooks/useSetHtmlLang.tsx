import { useEffect } from "react";

export const useHtmlLang = () => {
    const setHtmlLang = (lang: string) => {
        document.documentElement.lang = lang;
    };

    useEffect(() => {
        const savedLang = localStorage.getItem("language") || "ru";
        setHtmlLang(savedLang);
    }, []);

    return setHtmlLang;
};