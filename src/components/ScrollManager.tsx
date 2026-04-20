import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HEADER_OFFSET = 104;

function scrollToHashTarget(hash: string, attempt = 0) {
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) {
        if (attempt >= 10) return;
        window.setTimeout(() => scrollToHashTarget(hash, attempt + 1), 60);
        return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({
        top: Math.max(top, 0),
        behavior: "smooth",
    });
}

const ScrollManager = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            scrollToHashTarget(location.hash);
            return;
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [location.pathname, location.hash]);

    return null;
};

export default ScrollManager;
