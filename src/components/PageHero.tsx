import type React from "react";
import HeroImage640Avif from "@/assets/img/hero/hero-640.avif";
import HeroImage1024Avif from "@/assets/img/hero/hero-1024.avif";
import HeroImage1600Avif from "@/assets/img/hero/hero-1600.avif";
import HeroImage640Webp from "@/assets/img/hero/hero-640.webp";
import HeroImage1024Webp from "@/assets/img/hero/hero-1024.webp";
import HeroImage1600Webp from "@/assets/img/hero/hero-1600.webp";

const heroAvifSrcSet = `${HeroImage640Avif} 640w, ${HeroImage1024Avif} 1024w, ${HeroImage1600Avif} 1600w`;
const heroWebpSrcSet = `${HeroImage640Webp} 640w, ${HeroImage1024Webp} 1024w, ${HeroImage1600Webp} 1600w`;

type PageHeroProps = {
    ariaLabel: string;
    eyebrow: string;
    title: React.ReactNode;
    description: string;
    actions?: React.ReactNode;
};

const PageHero = ({ ariaLabel, eyebrow, title, description, actions }: PageHeroProps) => {
    return (
        <section
            className="relative flex min-h-[64vh] items-center justify-center overflow-hidden rounded-bl-[88px] sm:min-h-[70vh] sm:rounded-bl-[128px] lg:min-h-[78vh] lg:rounded-bl-[180px]"
            aria-label={ariaLabel}
        >
            <picture>
                <source srcSet={heroAvifSrcSet} type="image/avif" sizes="100vw" />
                <source srcSet={heroWebpSrcSet} type="image/webp" sizes="100vw" />
                <img
                    src={HeroImage1024Webp}
                    srcSet={heroWebpSrcSet}
                    sizes="100vw"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full rounded-bl-[88px] object-cover sm:rounded-bl-[128px] lg:rounded-bl-[180px]"
                    width={1600}
                    height={900}
                    loading="eager"
                    decoding="async"
                    fetchPriority="auto"
                />
            </picture>

            <div className="absolute inset-0 rounded-bl-[88px] bg-traffic-dark/55 pointer-events-none sm:rounded-bl-[128px] lg:rounded-bl-[180px]" aria-hidden="true" />
            <div
                className="absolute inset-0 rounded-bl-[88px] bg-gradient-to-b from-traffic-dark/30 via-transparent to-traffic-dark/70 pointer-events-none sm:rounded-bl-[128px] lg:rounded-bl-[180px]"
                aria-hidden="true"
            />

            <div className="relative z-10 container py-20 sm:py-24 flex flex-col items-center text-center">
                <p className="mb-4 text-sm sm:text-base font-semibold uppercase tracking-[0.28em] text-traffic-orange motion-safe:animate-fade-in">
                    {eyebrow}
                </p>
                <h1 className="max-w-5xl text-4xl leading-tight font-extrabold text-white drop-shadow-lg mb-6 sm:text-5xl md:text-6xl lg:text-7xl motion-safe:animate-fade-in-up">
                    {title}
                </h1>
                <p className="mx-auto mb-8 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl motion-safe:animate-fade-in [animation-delay:200ms]">
                    {description}
                </p>
                {actions ? (
                    <div className="flex w-full max-w-xl flex-col gap-4 justify-center sm:flex-row motion-safe:animate-fade-in [animation-delay:350ms]">
                        {actions}
                    </div>
                ) : null}
            </div>

            <div className="absolute left-0 bottom-0 w-full pointer-events-none z-0" aria-hidden="true">
                <div className="relative h-6 sm:h-6 md:h-8">
                    <div className="absolute inset-0 bg-traffic-lights [background-size:240%_100%] motion-safe:animate-traffic-line [animation-duration:10s] opacity-90" />
                    <div className="absolute inset-0 bg-traffic-lights [background-size:240%_100%] motion-safe:animate-traffic-line [animation-duration:10s] blur-md opacity-60" />
                </div>
            </div>
        </section>
    );
};

export default PageHero;
