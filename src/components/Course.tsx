import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UsersRound, Banknote, IdCard, CalendarClock, Building2, UserCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO, SITE_NAME, SITE_URL } from "@/components/SEO";
import PageHero from "@/components/PageHero";

const highlights = [
    {
        icon: UsersRound,
        title: "Maximaal 8 deelnemers",
        text: "Kleine groepen zorgen voor meer persoonlijke aandacht, rust in de les en gerichte begeleiding per deelnemer.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: Banknote,
        title: "Kosten",
        text: "Standaardtarief: EUR 650 incl. btw per persoon. All-in pakket tot u slaagt: EUR 825 incl. btw per persoon.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: IdCard,
        title: "Officiele certificering",
        text: "Na afronding ontvangt u het certificaat dat nodig is voor het aanvragen van de aanstellingspas.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: CalendarClock,
        title: "Opleidingsduur",
        text: "Het traject duurt 3 dagen, met per dag 7 uur klassikale theorie voor groepen tot 8 personen.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: Building2,
        title: "Bedrijfsopleidingen",
        text: "Ook beschikbaar in company voor groepen vanaf 4 personen, gepland van 09:00 tot 15:00 uur.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: UserCheck,
        title: "Minimumleeftijd",
        text: "Deelnemers moeten ouder dan 17 jaar zijn om te worden toegelaten tot de opleiding.",
        iconWrapperClassName: "bg-green-600",
    },
];

export default function Course() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Course",
        name: "Opleiding Verkeersregelaar",
        description:
            "Praktijkgerichte opleiding verkeersregelaar met theorie, agressietraining en examenbegeleiding.",
        provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
        },
    };

    return (
        <>
            <SEO
                title="Opleiding Verkeersregelaar | Verkeers Support B.V."
                description="Volg de opleiding verkeersregelaar bij Verkeers Support B.V. Een professioneel en praktijkgericht traject met heldere theorie, certificering en persoonlijke begeleiding."
                path="/opleiding"
                jsonLd={jsonLd}
            />
            <Header />
            <PageHero
                ariaLabel="Opleiding verkeersregelaar"
                eyebrow="Praktijkgericht traject • Kleine groepen"
                title="Professionele opleiding tot verkeersregelaar"
                description="Een zorgvuldig opgebouwd opleidingstraject waarin u in drie dagen wordt voorbereid op een veilige en deskundige inzet in de praktijk, met heldere theorie, persoonlijke begeleiding en officiële certificering."
                actions={
                    <>
                        <Button asChild size="lg" className="w-full sm:w-auto bg-traffic-orange text-white hover:bg-traffic-orange/90">
                            <a href="#aanmelden">Meld je aan</a>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto border-white/60 bg-white/10 text-white hover:bg-white/20">
                            <Link to="/#contact">Vragen? Neem contact op</Link>
                        </Button>
                    </>
                }
            />

            <section className="py-16 sm:py-24 bg-background">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 sm:gap-10 items-start mb-14">
                        <div className="motion-safe:animate-fade-in-up">
                            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                                Opleidingsinhoud
                            </p>
                            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-traffic-dark dark:text-white">
                                Wat kunt u van deze opleiding verwachten?
                            </h2>
                            <p className="mt-4 text-base sm:text-lg text-muted-foreground dark:text-white/80">
                                Een overzichtelijk leertraject voor toekomstige verkeersregelaars, ingericht op kwaliteit,
                                duidelijke uitleg en een goede voorbereiding op certificering en inzet in de praktijk. Toelating geldt voor deelnemers ouder dan 17 jaar.
                            </p>
                        </div>

                        <div className="rounded-[28px] border border-border/60 bg-[hsl(var(--card))] p-6 sm:p-8 shadow-elegant motion-safe:animate-fade-in">
                            <div className="grid gap-4">
                                {[
                                    "Kleine groepen met maximaal 8 deelnemers",
                                    "Professionele begeleiding tijdens het volledige leertraject",
                                    "Duidelijke structuur met klassikale theoriedagen",
                                    "Gerichte voorbereiding op certificering en aanstellingspas",
                                    "Toegankelijk voor deelnemers ouder dan 17 jaar",
                                ].map((item) => (
                                    <div key={item} className="flex items-start gap-3">
                                        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-traffic-orange" />
                                        <p className="mb-0 text-sm sm:text-base text-muted-foreground dark:text-white/80">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {highlights.map(({ icon: Icon, title, text, iconWrapperClassName, iconClassName }, i) => (
                            <Card
                                key={title}
                                className="border border-border/60 bg-[hsl(var(--card))] shadow-elegant motion-safe:animate-fade-in"
                                style={{ animationDelay: `${i * 120}ms` }}
                            >
                                <CardHeader className="items-center">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-glow mb-3 ${iconWrapperClassName ?? "bg-traffic-orange"}`}>
                                        <Icon className={`w-6 h-6 ${iconClassName ?? "text-white"}`} aria-hidden="true" />
                                    </div>
                                    <CardTitle className="text-center">{title}</CardTitle>
                                </CardHeader>
                                <CardContent className="text-center text-muted-foreground">{text}</CardContent>
                            </Card>
                        ))}
                    </div>

                    <div id="aanmelden" className="mt-14 rounded-[28px] border border-border/60 bg-[linear-gradient(145deg,hsl(var(--card))_0%,hsl(var(--secondary))_100%)] p-8 sm:p-10 shadow-elegant text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                            Interesse?
                        </p>
                        <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-traffic-dark dark:text-white">
                            Vraag beschikbare data en aanmeldinformatie aan
                        </h3>
                        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground dark:text-white/80">
                            Wilt u uzelf of meerdere medewerkers aanmelden? Neem contact met ons op voor planning, beschikbaarheid en het meest passende opleidingspakket.
                        </p>
                        <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
                            <Button asChild size="lg" className="w-full sm:w-auto bg-traffic-orange text-white hover:bg-traffic-orange/90">
                                <Link to="/#contact">Aanmelden of informatie aanvragen</Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                                <a href="tel:+31617038632">Bel direct</a>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
