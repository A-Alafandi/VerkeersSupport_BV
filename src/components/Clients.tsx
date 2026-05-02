import { useRef, useCallback, useEffect, useState } from "react";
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

const Clients = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateScrollState = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    }, []);

    useEffect(() => {
        updateScrollState();
    }, [updateScrollState]);

    const scroll = (dir: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const card = el.querySelector("article") as HTMLElement | null;
        const step = (card?.offsetWidth ?? 256) + 20;
        el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
    };

    // @ts-ignore
    return (
        <section className="bg-white py-16 dark:bg-traffic-dark/90 sm:py-24">
            <div className="container">

                <div className="mb-12 max-w-3xl mx-auto text-center motion-safe:animate-fade-in-up">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                        Klanten &amp; partners
                    </p>
                    <h2 className="mt-2 mb-4 text-3xl font-bold tracking-tight text-traffic-dark dark:text-white sm:text-4xl md:text-5xl">
                        Met wie werken  <span className="text-traffic-orange">wij</span>?
                    </h2>
                    <p className="text-base leading-relaxed text-muted-foreground dark:text-white/80 sm:text-lg">
                        Wij ondersteunen onder andere deze organisaties door heel Nederland.
                    </p>
                </div>

                {/* Arrow row — right-aligned, desktop only; disabled at list boundaries */}
                <div className="mb-6 hidden justify-end gap-2 sm:flex" aria-hidden="true">
                    <button
                        onClick={() => scroll("left")}
                        disabled={!canScrollLeft}
                        aria-label="Vorige"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-traffic-dark shadow-sm transition-colors hover:border-traffic-orange hover:text-traffic-orange disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-traffic-orange"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        disabled={!canScrollRight}
                        aria-label="Volgende"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-traffic-dark shadow-sm transition-colors hover:border-traffic-orange hover:text-traffic-orange disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-traffic-orange"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>

                {/* Scroll track — finite list, no clones in the DOM */}
                <div
                    ref={scrollRef}
                    onScroll={updateScrollState}
                    className="flex gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    aria-label="Klanten en opdrachtgevers"
                >
                    {clients.map(({ label, icon: Icon }) => (
                        <article
                            key={label}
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
