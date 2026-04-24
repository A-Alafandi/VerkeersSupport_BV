import { Phone, Mail } from "lucide-react";
import React from "react";
import HeroImage640Avif from "@/assets/img/hero/hero-640.avif";
import HeroImage1024Avif from "@/assets/img/hero/hero-1024.avif";
import HeroImage1600Avif from "@/assets/img/hero/hero-1600.avif";
import HeroImage640Webp from "@/assets/img/hero/hero-640.webp";
import HeroImage1024Webp from "@/assets/img/hero/hero-1024.webp";
import HeroImage1600Webp from "@/assets/img/hero/hero-1600.webp";

const heroAvifSrcSet = `${HeroImage640Avif} 640w, ${HeroImage1024Avif} 1024w, ${HeroImage1600Avif} 1600w`;
const heroWebpSrcSet = `${HeroImage640Webp} 640w, ${HeroImage1024Webp} 1024w, ${HeroImage1600Webp} 1600w`;

const heroRadius =
    "rounded-bl-[88px] rounded-br-[88px] sm:rounded-bl-[128px] sm:rounded-br-[128px] lg:rounded-bl-[180px]";

const Hero = () => {
    return (
        <section aria-label="Introductiesectie">
            <div
                className={`relative flex min-h-[560px] items-center justify-center overflow-hidden sm:min-h-[620px] lg:min-h-[720px] ${heroRadius}`}
            >
                <picture>
                    <source srcSet={heroAvifSrcSet} type="image/avif" sizes="100vw" />
                    <source srcSet={heroWebpSrcSet} type="image/webp" sizes="100vw" />
                    <img
                        src={HeroImage1600Webp}
                        srcSet={heroWebpSrcSet}
                        sizes="100vw"
                        alt=""
                        aria-hidden="true"
                        className={`absolute inset-0 h-full w-full object-cover ${heroRadius}`}
                        width={1600}
                        height={900}
                        loading="eager"
                        decoding="async"
                        fetchpriority="high"
                    />
                </picture>

                <div
                    className={`pointer-events-none absolute inset-0 bg-traffic-dark/50 ${heroRadius}`}
                    aria-hidden="true"
                />

                <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-traffic-dark/30 via-transparent to-traffic-dark/70 ${heroRadius}`}
                    aria-hidden="true"
                />

                <div className="relative z-10 container flex flex-col items-center py-20 sm:py-24">
                    <p className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange motion-safe:animate-fade-in sm:text-base">
                        Landelijk inzetbaar
                    </p>

                    <h1 className="mb-6 max-w-5xl text-center text-3xl font-extrabold leading-tight text-white drop-shadow-lg motion-safe:animate-fade-in-up sm:text-4xl md:text-6xl lg:text-7xl">
                        Professionele verkeersregelaars voor infra, evenementen en calamiteiten
                    </h1>

                    <div className="flex w-full max-w-3xl flex-col items-stretch justify-center gap-4 text-white/85 motion-safe:animate-fade-in [animation-delay:600ms] sm:flex-row sm:gap-5">
                        <ContactCard
                            icon={<Phone className="h-7 w-7 text-white" />}
                            label="Bel direct"
                            value="+31 6 17038632"
                            href="tel:+31617038632"
                        />

                        <ContactCard
                            icon={<Mail className="h-7 w-7 text-white" />}
                            label="E-mail ons"
                            value="info@verkeersupport.nl"
                            href="mailto:info@verkeersupport.nl"
                        />
                    </div>
                </div>

                <div
                    className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden ${heroRadius}`}
                    aria-hidden="true"
                >
                    <div className="relative h-6 md:h-8">
                        <div className="absolute inset-0 bg-traffic-lights [background-size:240%_100%] motion-safe:animate-traffic-line [animation-duration:10s]" />
                    </div>
                </div>
            </div>

            <div className="container py-12 sm:py-16">
                <div className="grid gap-8 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <h2 className="text-2xl font-bold leading-tight text-traffic-dark sm:text-3xl md:text-4xl">
                            Veiligheid en duidelijke aansturing in verkeersregeling
                        </h2>
                    </div>

                    <div className="md:col-span-7">
                        <p className="text-base leading-8 text-traffic-dark/80 sm:text-lg">
                            Verkeers Support B.V. helpt opdrachtgevers die een verkeersregelaar willen inhuren
                            voor verkeersbegeleiding, tijdelijke verkeersmaatregelen en een veilige doorstroming.
                            Met korte lijnen, duidelijke aansturing en betrouwbare bezetting ondersteunen wij
                            projecten in infra, bouw, evenementen en calamiteiten.
                        </p>
                    </div>
                </div>

                {/*<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">*/}
                {/*    {[*/}
                {/*        {*/}
                {/*            title: "Gecertificeerde verkeersregelaars",*/}
                {/*            text: "Professionele inzet voor verkeersveiligheid, verkeersbegeleiding en tijdelijke verkeersmaatregelen.",*/}
                {/*        },*/}
                {/*        {*/}
                {/*            title: "Duidelijke aansturing",*/}
                {/*            text: "Eén vast aanspreekpunt, snelle afstemming en heldere communicatie tijdens iedere opdracht.",*/}
                {/*        },*/}
                {/*        {*/}
                {/*            title: "Betrouwbare bezetting",*/}
                {/*            text: "24/7 inzetbaar voor infra, evenementen verkeer regelen en spoedopdrachten door heel Nederland.",*/}
                {/*        },*/}
                {/*    ].map((item) => (*/}
                {/*        <article*/}
                {/*            key={item.title}*/}
                {/*            className="rounded-[24px] border border-border/60 bg-card p-5 shadow-elegant"*/}
                {/*        >*/}
                {/*            <h3 className="text-xl font-bold text-traffic-dark dark:text-white">*/}
                {/*                {item.title}*/}
                {/*            </h3>*/}
                {/*            <p className="mb-0 mt-3 text-sm leading-7 text-muted-foreground sm:text-base">*/}
                {/*                {item.text}*/}
                {/*            </p>*/}
                {/*        </article>*/}
                {/*    ))}*/}
                {/*</div>*/}
            </div>
        </section>
    );
};

const ContactCard = ({
                         icon,
                         label,
                         value,
                         href,
                     }: {
    icon: React.ReactNode;
    label: string;
    value: string;
    href?: string;
}) => {
    const inner = (
        <div className="flex min-h-[92px] w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-lg transition-colors duration-300 hover:bg-white/14 sm:gap-4 sm:px-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15 shadow-md">
                {icon}
            </div>

            <div className="min-w-0 text-left">
                <p className="mb-1 text-sm uppercase tracking-[0.14em] text-white/70">
                    {label}
                </p>
                <p className="mb-0 break-words text-base font-semibold text-white sm:text-lg">
                    {value}
                </p>
            </div>
        </div>
    );

    return href ? (
        <a
            href={href}
            className="block w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:flex-1"
        >
            {inner}
        </a>
    ) : (
        inner
    );
};

export default Hero;