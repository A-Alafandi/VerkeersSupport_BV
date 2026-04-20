import { useEffect, useRef } from "react";

type TurnstileRenderOptions = {
    sitekey: string;
    action?: string;
    theme?: "light" | "dark" | "auto";
    callback?: (token: string) => void;
    "expired-callback"?: () => void;
    "error-callback"?: () => void;
};

type TurnstileApi = {
    render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
    reset: (widgetId?: string) => void;
    remove?: (widgetId: string) => void;
};

declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}

type TurnstileWidgetProps = {
    siteKey: string;
    action?: string;
    className?: string;
    resetKey?: number;
    theme?: "light" | "dark" | "auto";
    onTokenChange: (token: string) => void;
};

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";
const TURNSTILE_SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstileScript() {
    if (window.turnstile) {
        return Promise.resolve();
    }

    const existingScript = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existingScript) {
        return new Promise<void>((resolve, reject) => {
            existingScript.addEventListener("load", () => resolve(), { once: true });
            existingScript.addEventListener("error", () => reject(new Error("Turnstile script kon niet worden geladen.")), {
                once: true,
            });
        });
    }

    return new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Turnstile script kon niet worden geladen."));
        document.head.append(script);
    });
}

const TurnstileWidget = ({
    siteKey,
    action = "job_application",
    className,
    resetKey = 0,
    theme = "light",
    onTokenChange,
}: TurnstileWidgetProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);

    useEffect(() => {
        let isCancelled = false;

        const mountWidget = async () => {
            if (!siteKey || !containerRef.current) return;

            await loadTurnstileScript();

            if (isCancelled || !containerRef.current || !window.turnstile) return;

            containerRef.current.innerHTML = "";
            widgetIdRef.current = window.turnstile.render(containerRef.current, {
                sitekey: siteKey,
                action,
                theme,
                callback: (token) => onTokenChange(token),
                "expired-callback": () => onTokenChange(""),
                "error-callback": () => onTokenChange(""),
            });
        };

        mountWidget().catch(() => onTokenChange(""));

        return () => {
            isCancelled = true;
            if (widgetIdRef.current && window.turnstile?.remove) {
                window.turnstile.remove(widgetIdRef.current);
                widgetIdRef.current = null;
            }
        };
    }, [action, onTokenChange, siteKey, theme]);

    useEffect(() => {
        if (!widgetIdRef.current || !window.turnstile) return;

        window.turnstile.reset(widgetIdRef.current);
        onTokenChange("");
    }, [onTokenChange, resetKey]);

    return <div ref={containerRef} className={className} />;
};

export default TurnstileWidget;
