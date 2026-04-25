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
        text: "Kleine groepen zorgen voor persoonlijke aandacht, duidelijke uitleg en gerichte begeleiding.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: Banknote,
        title: "Investering",
        text: (
            <>
                <strong className="text-traffic-dark dark:text-white">€ 650 p.p.</strong> all-in. Met herkansing tot u slaagt:{" "}
                <strong className="text-traffic-dark dark:text-white">€ 825 p.p.</strong>. Beide tarieven zijn inclusief btw.
            </>
        ),
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: IdCard,
        title: "Officiële certificering",
        text: "Na succesvolle afronding ontvangt u het erkende certificaat voor de aanvraag van de aanstellingspas.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: CalendarClock,
        title: "Opleidingsduur",
        text: "De opleiding duurt 3 dagen, met 7 uur klassikale theorie per dag.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: Building2,
        title: "In-company opleiding",
        text: "Ook mogelijk op uw locatie, als maatwerkopleiding voor groepen vanaf 4 personen.",
        iconWrapperClassName: "bg-green-600",
    },
    {
        icon: UserCheck,
        title: "Minimumleeftijd",
        text: "Toegankelijk voor deelnemers vanaf 18 jaar.",
        iconWrapperClassName: "bg-green-600",
    },
];

export default function Course() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Course",
        name: "Opleiding Verkeersregelaar",
        description: "Praktijkgerichte opleiding verkeersregelaar met theorie, begeleiding en certificering.",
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
                description="Volg de opleiding verkeersregelaar bij Verkeers Support B.V. Een professioneel en praktijkgericht traject met duidelijke theorie, persoonlijke begeleiding en officiële certificering."
                path="/opleiding"
                jsonLd={jsonLd}
            />

            <Header />

            <PageHero
                ariaLabel="Opleiding verkeersregelaar"
                eyebrow="Praktijkgericht traject • Kleine groepen"
                title="Professionele opleiding tot verkeersregelaar"
                description="Word in drie dagen voorbereid op een veilige en professionele inzet als verkeersregelaar, met duidelijke theorie, persoonlijke begeleiding en officiële certificering."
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
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                                Opleidingsinhoud
                            </p>

                            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-traffic-dark dark:text-white">
                                Wat kunt u verwachten?
                            </h2>

                            <p className="mt-4 text-base sm:text-lg text-muted-foreground dark:text-white/80">
                                Een overzichtelijk leertraject voor toekomstige verkeersregelaars,
                                gericht op duidelijke uitleg, praktijkgerichte voorbereiding en
                                officiële certificering. Toelating geldt voor deelnemers vanaf 18 jaar.
                            </p>
                        </div>

                        <div className="rounded-[28px] border border-border/60 bg-[hsl(var(--card))] p-6 sm:p-8 shadow-elegant">
                            <div className="grid gap-4">
                                {[
                                    "Kleine groepen met maximaal 8 deelnemers",
                                    "Persoonlijke begeleiding gedurende het hele traject",
                                    "Duidelijke structuur met klassikale theoriedagen",
                                    "Gerichte voorbereiding op certificering en aanstellingspas",
                                    "Toegankelijk voor deelnemers vanaf 18 jaar",
                                ].map((item) => (
                                    <div key={item} className="flex items-start gap-3">
                                        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-traffic-orange" />
                                        <p className="text-sm sm:text-base text-muted-foreground dark:text-white/80">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {highlights.map(({ icon: Icon, title, text, iconWrapperClassName }) => (
                            <Card key={title} className="border border-border/60 bg-[hsl(var(--card))] shadow-elegant">
                                <CardHeader className="items-center">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-glow mb-3 ${iconWrapperClassName}`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>

                                    <CardTitle className="text-center">{title}</CardTitle>
                                </CardHeader>

                                <CardContent className="text-center text-muted-foreground">
                                    {text}
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div id="aanmelden" className="mt-14 rounded-[28px] border border-border/60 bg-[linear-gradient(145deg,hsl(var(--card))_0%,hsl(var(--secondary))_100%)] p-8 sm:p-10 shadow-elegant text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-traffic-orange">
                            Interesse?
                        </p>

                        <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-traffic-dark dark:text-white">
                            Vraag direct beschikbare data en aanmeldinformatie aan
                        </h3>

                        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground dark:text-white/80">
                            Wilt u uzelf of meerdere medewerkers aanmelden? Neem contact met ons op
                            voor planning, beschikbaarheid en het meest passende opleidingspakket.
                        </p>

                        <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
                            <Button asChild size="lg" className="w-full sm:w-auto bg-traffic-orange text-white hover:bg-traffic-orange/90">
                                <Link to="/#contact">Aanmelden of informatie aanvragen</Link>
                            </Button>

                            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                                <a href="tel:+31638444777">Bel direct</a>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}