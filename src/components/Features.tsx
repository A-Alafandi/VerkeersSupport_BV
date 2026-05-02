import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Phone, Shield, Settings, Clock, CheckCircle } from "lucide-react";
import type { ComponentType } from "react";
import CEO1Image from "@/assets/img/CEO1.webp";
import CEO2Image from "@/assets/img/CEO2.webp";
import Work1Image from "@/assets/img/WORK1.webp";
import Work2Image from "@/assets/img/WORK2.webp";
import Work3Image from "@/assets/img/WORK3.webp";

/**
 * Tip (future-proofing):
 * - In de toekomst wil je foto's i.p.v. iconen tonen.
 *   Je kunt dan per item `imageSrc` invullen; zolang die ontbreekt valt het terug op `icon`.
 */
type FeatureItem = {
    title: string;
    description: string;
    icon?: ComponentType<{ className?: string }>;
    imageSrc?: string;
    color: string;
};

const featureIconColor = "bg-green-500";

const leadership = [
    {
        name: "Abdulkader Fattouh",
        role: "CEO & Co-founder",
        image: CEO1Image,
        bio: "Actief in de verkeersveiligheid sinds 2023. Oprichter van Uranu Services en medeoprichter van Verkeers Support B.V. Gespecialiseerd in het opleiden van verkeersregelaars en het leveren van kwaliteit, veiligheid en vakmanschap.",
    },
    {
        name: "Abdullatif Othman",
        role: "Co-founder & Planner",
        image: CEO2Image,
        bio: "Medeoprichter van Verkeers Support B.V. Actief in de verkeersregeling sinds 2023, met focus op veiligheid, overzicht en een professionele uitvoering van ieder project.",
    },
];

const galleryImages = [
    {
        image: Work1Image,
        alt: "Gecertificeerde verkeersregelaars van Verkeers Support B.V. tijdens verkeersbegeleiding op locatie",
    },
    {
        image: Work2Image,
        alt: "Verkeersregelaars van Verkeers Support B.V. tijdens een opdracht met tijdelijke verkeersmaatregelen",
    },
    {
        image: Work3Image,
        alt: "Werkzaamheden en verkeersbegeleiding door Verkeers Support B.V. bij een verkeersmaatregel",
    },
];

const features: FeatureItem[] = [
    {
        title: "Gecertificeerd & vakbekwaam",
        description:
            "Onze verkeersregelaars zijn intern getraind, VCA-georiënteerd en werken volgens de meest recente landelijke richtlijnen.",
        icon: GraduationCap,
        color: featureIconColor,
    },
    {
        title: "Één vast aanspreekpunt",
        description:
            "Korte lijnen, snelle schakeling. U heeft altijd een vaste contactpersoon die uw project en planning kent.",
        icon: Phone,
        color: featureIconColor,
    },
    {
        title: "Reserveteam paraat",
        description:
            "Onvoorziene uitval of een piekmoment? Ons reserveteam staat 24/7 stand-by voor directe inzet.",
        icon: Shield,
        color: featureIconColor,
    },
    {
        title: "Oplossingen op maat",
        description:
            "Elke locatie en situatie is anders. We stemmen bezetting, looproutes en bebording af op uw risico-analyse.",
        icon: Settings,
        color: featureIconColor,
    },
    {
        title: "Altijd bereikbaar",
        description:
            "Dag en nacht inzetbaar ook in het weekend en tijdens feestdagen. Storingsdienst en spoedlijn beschikbaar.",
        icon: Clock,
        color: featureIconColor,
    },
    {
        title: "Complete ontzorging",
        description:
            "Van intake en vergunningcheck tot uitvoer en nazorg: wij nemen de regie uit handen en leveren meetbaar resultaat.",
        icon: CheckCircle,
        color: featureIconColor,
    },
];

const Features = () => {
    return (
        <section id="over-ons" className="py-16 sm:py-20 bg-white dark:bg-traffic-dark/90">
            <div className="container">
                <div className="text-center mb-12 max-w-3xl mx-auto motion-safe:animate-fade-in-up">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                        Wie zijn wij?
                    </p>
                    <h2 className="mt-2 mb-4 text-3xl font-bold tracking-tight text-traffic-dark dark:text-white sm:text-4xl md:text-5xl">
                        Over Verkeers<span className="text-traffic-orange">Support</span>
                    </h2>
                    <p className="text-base sm:text-lg text-muted-foreground dark:text-white/80">
                        Met gecertificeerde verkeersregelaars, heldere communicatie en flexibele inzet zorgen wij voor
                        verkeersveiligheid en verkeersbegeleiding op iedere locatie. Van tijdelijke verkeersmaatregelen
                        in stedelijke gebieden tot evenementen en calamiteiten: wij schakelen snel en professioneel.
                    </p>
                </div>

                <div className="mb-14 grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
                    <div className="relative min-h-[320px] overflow-hidden rounded-[24px] shadow-elegant motion-safe:animate-fade-in sm:min-h-[380px] lg:min-h-[520px]">
                        <img
                            src={Work1Image}
                            alt="Verkeers Support B.V. aan het werk met verkeersregelaars op locatie"
                            className="absolute inset-0 h-full w-full object-cover object-[center_46%] sm:object-[center_48%] lg:object-[center_50%]"
                            loading="lazy"
                            decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-traffic-dark/80 via-traffic-dark/45 to-transparent" />
                        <div className="relative z-10 flex h-full max-w-xl flex-col justify-end p-6 sm:p-8 lg:p-10">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                                Veiligheid in uitvoering
                            </p>
                            <h3 className="mb-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                                Een betrokken team dat zichtbaar het verschil maakt op straat
                            </h3>
                            <p className="mb-0 text-base sm:text-lg text-white/85">
                                Van Amsterdam en Rotterdam tot Utrecht, Eindhoven en Breda: wij combineren
                                snelle schakeling, professionele uitstraling en duidelijke communicatie op elke locatie.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 sm:gap-5">
                        {galleryImages.slice(1).map((item, index) => (
                            <div
                                key={item.alt}
                                className="group relative min-h-[220px] overflow-hidden rounded-[22px] shadow-elegant motion-safe:animate-fade-in sm:min-h-[240px] lg:min-h-[248px]"
                                style={{ animationDelay: `${index * 120}ms` }}
                            >
                                <img
                                    src={item.image}
                                    alt={item.alt}
                                    className="absolute inset-0 h-full w-full object-cover object-center"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-traffic-dark/65 via-traffic-dark/10 to-transparent" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mb-14">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                                Ons leiderschap
                            </p>
                            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-traffic-dark dark:text-white">
                            De mensen achter Verkeers<span className="text-traffic-orange">Support</span>.
                            </h3>
                        </div>
                        <p className="max-w-xl text-sm sm:text-base text-muted-foreground dark:text-white/80">
                            Een compacte directie met korte lijnen, duidelijke planning en focus op kwaliteit in de uitvoering.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
                        {leadership.map((person, index) => (
                            <article
                                key={person.name}
                                className="overflow-hidden rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-elegant motion-safe:animate-fade-in"
                                style={{ animationDelay: `${index * 120}ms` }}
                            >
                                <div className="grid grid-cols-1 items-stretch sm:grid-cols-[0.92fr_1.08fr]">
                                    <div className="aspect-[4/3.8] overflow-hidden sm:aspect-auto sm:min-h-[320px]">
                                        <img
                                            src={person.image}
                                            alt={person.name}
                                            className="h-full w-full object-cover object-[center_18%] sm:object-[center_20%]"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                    <div className="flex flex-col justify-start p-6 sm:p-7 lg:p-8">
                                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-traffic-orange">
                                            {person.role}
                                        </p>
                                        <h4 className="mt-3 text-xl font-bold text-traffic-dark dark:text-white sm:text-2xl">
                                            {person.name}
                                        </h4>
                                        <p className="mt-4 mb-0 text-sm sm:text-base text-muted-foreground dark:text-white/80">
                                            {person.bio}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mb-8 text-center max-w-3xl mx-auto">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                        Onze voordelen
                    </p>
                    <h3 className="mt-2 mb-4 text-2xl font-bold tracking-tight text-traffic-dark dark:text-white sm:text-3xl">
                        Waarom kiezen voor Verkeers<span className="text-traffic-orange">Support</span>?
                    </h3>
                    <p className="text-base sm:text-lg text-muted-foreground dark:text-white/80">
                        Bij verkeerssituaties telt betrouwbaarheid. Daarom werken wij met gecertificeerde verkeersregelaars, duidelijke communicatie en snelle planning.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        return (
                            <Card
                                key={feature.title}
                                className="border border-[hsl(var(--border))] motion-safe:animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <CardHeader className="items-center">
                                    <div
                                        className={`w-14 h-14 ${feature.color} rounded-lg flex items-center justify-center mb-4 dark:bg-opacity-90 overflow-hidden`}
                                    >
                                        {feature.imageSrc ? (
                                            <img
                                                src={feature.imageSrc}
                                                alt={feature.title}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        ) : IconComponent ? (
                                            <IconComponent className="w-6 h-6 text-white" aria-hidden="true" />
                                        ) : null}
                                    </div>
                                    <CardTitle className="text-lg sm:text-xl text-center text-traffic-dark dark:text-white">
                                        {feature.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="text-center text-muted-foreground dark:text-white/80 text-sm sm:text-base">
                                    {feature.description}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;
