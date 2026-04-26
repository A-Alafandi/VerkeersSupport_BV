import { useRef, useCallback, useEffect } from "react";
import {
    Building2,
    HardHat,
    Hammer,
    CalendarDays,
    Truck,
    Car,
    AlertTriangle,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import type { ComponentType } from "react";

type ClientItem = { label: string; icon: ComponentType<{ className?: string }> };

const clients: ClientItem[] = [
    { label: "Gemeenten",                    icon: Building2 },
    { label: "Aannemers",                    icon: HardHat },
    { label: "Bouwbedrijven",               icon: Hammer },
    { label: "Evenementenorganisaties",      icon: CalendarDays },
    { label: "Infrabedrijven",               icon: Truck },
    { label: "Parkeerorganisaties",          icon: Car },
    { label: "Tijdelijke verkeerssituaties", icon: AlertTriangle },
];

// Triple the items so we always have content on both sides to warp into
const track = [...clients, ...clients, ...clients];

const Clients = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Initialise scroll at the middle set so both directions work
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        el.scrollLeft = el.scrollWidth / 3;
    }, []);

    // After every scroll event, warp instantly when entering a clone zone.
    // Because the clone content is identical the jump is invisible.
    const warp = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const setWidth = el.scrollWidth / 3;
        if (el.scrollLeft < setWidth) {
            el.scrollLeft += setWidth;
        } else if (el.scrollLeft >= setWidth * 2) {
            el.scrollLeft -= setWidth;
        }
    }, []);

    const scroll = (dir: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const card = el.querySelector("article") as HTMLElement | null;
        const step = (card?.offsetWidth ?? 256) + 20;
        el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
    };

    return (
        <section className="bg-white py-16 dark:bg-traffic-dark/90 sm:py-24">
            <div className="container">

                {/* Heading — identical pattern to Services & Features */}
                <div className="mb-12 max-w-3xl mx-auto text-center motion-safe:animate-fade-in-up">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                        Onze opdrachtgevers
                    </p>
                    <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-traffic-dark dark:text-white sm:text-4xl md:text-5xl">
                        Met wie werken wij?
                    </h2>
                    <p className="text-base leading-relaxed text-muted-foreground dark:text-white/80 sm:text-lg">
                        Wij ondersteunen onder andere deze organisaties door heel Nederland.
                    </p>
                </div>

                {/* Arrow row — right-aligned, desktop only */}
                <div className="mb-6 hidden justify-end gap-2 sm:flex">
                    <button
                        onClick={() => scroll("left")}
                        aria-label="Vorige"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-traffic-dark shadow-sm transition-colors hover:border-traffic-orange hover:text-traffic-orange dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-traffic-orange"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        aria-label="Volgende"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-traffic-dark shadow-sm transition-colors hover:border-traffic-orange hover:text-traffic-orange dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-traffic-orange"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>

                {/* Scroll track */}
                <div
                    ref={scrollRef}
                    onScroll={warp}
                    className="flex gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {track.map(({ label, icon: Icon }, i) => (
                        <article
                            key={`${label}-${i}`}
                            className="flex w-[72vw] max-w-[240px] shrink-0 flex-col items-center rounded-2xl border border-slate-100 bg-white px-6 py-8 text-center transition-colors duration-200 hover:border-traffic-orange/40 dark:border-white/8 dark:bg-white/5 sm:w-60 lg:w-64"
                        >
                            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-traffic-orange/10 text-traffic-orange">
                                <Icon className="h-8 w-8" aria-hidden="true" />
                            </div>
                            <h3 className="text-sm font-bold text-traffic-dark dark:text-white sm:text-base">
                                {label}
                            </h3>
                        </article>
                    ))}
                </div>

                {/* Swipe hint — mobile only */}
                <p className="mt-5 text-center text-xs text-muted-foreground sm:hidden">
                    Swipe om meer te zien
                </p>

            </div>
        </section>
    );
};

export default Clients;
