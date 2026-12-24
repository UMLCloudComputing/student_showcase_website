import { useCallback, useState } from 'react';

const STORAGE_KEY = 'intro-seen';

interface UseIntroOptions {
    oncePerSession?: boolean;
}

export function useIntro({ oncePerSession = true }: UseIntroOptions = {}) {
    const [show, setShow] = useState(() => shouldShowIntro(oncePerSession));

    const dismiss = useCallback(() => {
        try {
            sessionStorage.setItem(STORAGE_KEY, '1');
        } catch {}
        setShow(false);
    }, []);

    return { show, dismiss };
}

function shouldShowIntro(oncePerSession: boolean): boolean {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        return false;
    if (!oncePerSession) return true;
    try {
        return sessionStorage.getItem(STORAGE_KEY) === null;
    } catch {
        return true;
    }
}
