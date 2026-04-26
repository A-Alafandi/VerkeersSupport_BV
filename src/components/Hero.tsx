import { Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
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
                        Gecertificeerde verkeersregelaars nodig?
                        Wij staan snel en professioneel voor u klaar.
                    </h1>

                    <div className="flex flex-wrap justify-center gap-3 motion-safe:animate-fade-in [animation-delay:600ms] sm:gap-4">
                        <Button
                            size="default"
                            className="gap-2 bg-traffic-orange px-5 text-sm text-white shadow-[0_0_24px_4px_hsl(var(--traffic-orange)/0.35)] hover:bg-traffic-orange/90 sm:h-12 sm:px-8 sm:text-base"
                            asChild
                        >
                            <a href="#contact">
                                <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                                Offerte aanvragen
                            </a>
                        </Button>

                        <Button
                            size="default"
                            variant="outline"
                            className="gap-2 border-white/30 bg-white/10 px-5 text-sm text-white hover:bg-white/20 hover:text-white sm:h-12 sm:px-8 sm:text-base"
                            asChild
                        >
                            <a href="tel:+31634550322">
                                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                                Spoed? Bel ons
                            </a>
                        </Button>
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
                            Verkeers Support B.V. levert gecertificeerde verkeersregelaars
                            voor wegwerkzaamheden, evenementen, calamiteiten en tijdelijke verkeerssituaties door heel Nederland.
                            Wij zorgen voor veilige verkeersdoorstroming, duidelijke communicatie en betrouwbare inzet op locatie.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;