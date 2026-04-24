import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { SEO } from "@/components/SEO";

const sections = [
    {
        title: "Welke gegevens wij ontvangen",
        items: [
            "Contactformulier: type aanvrager, naam, e-mailadres, telefoonnummer, eventueel bedrijfsnaam en bericht.",
            "Sollicitatieformulier: naam, e-mailadres, telefoonnummer, woonplaats, werkervaring, motivatie en uw CV in PDF-formaat.",
            "Technische beveiligingsgegevens: IP-adres, rate limiting metadata en captcha-verificatie voor spam- en misbruikpreventie.",
        ],
    },
    {
        title: "Waarvoor wij uw gegevens gebruiken",
        items: [
            "Om contact op te nemen over uw aanvraag, offerte of spoedverzoek.",
            "Om sollicitaties te beoordelen en kandidaten terug te bellen of te mailen.",
            "Om misbruik, spam en onbevoegde uploads te blokkeren.",
        ],
    },
    {
        title: "Hoe formulieren en CV's worden verwerkt",
        items: [
            "Berichten via het contactformulier worden via Web3Forms doorgestuurd naar het opgegeven bedrijfsadres.",
            "Sollicitaties worden via onze beveiligde server verwerkt en als e-mail met PDF-bijlage naar het recruitmentadres verstuurd.",
            "Uploads zijn beperkt tot 1 PDF-bestand van maximaal 5 MB en worden server-side gevalideerd op type, extensie en PDF-signatuur.",
            "CV's worden niet publiek gepubliceerd en zijn alleen bedoeld voor interne beoordeling van uw sollicitatie.",
        ],
    },
    {
        title: "Bewaartermijnen",
        items: [
            "Contactaanvragen bewaren wij alleen zolang nodig is om uw vraag of opdracht af te handelen.",
            "Sollicitaties en CV's bewaren wij niet langer dan nodig is voor de sollicitatieprocedure, tenzij er een wettelijke reden is om dit langer te doen.",
        ],
    },
    {
        title: "Diensten van derden",
        items: [
            "Cloudflare Turnstile wordt gebruikt om geautomatiseerde inzendingen te beperken.",
            "Web3Forms wordt gebruikt voor verwerking van het contactformulier.",
            "Onze e-mail- en hostinginfrastructuur draait via Hostinger of een vergelijkbare hosting- en mailprovider.",
        ],
    },
];

export default function PrivacyPolicy() {
    return (
        <>
            <SEO
                title="Privacybeleid | Verkeers Support B.V."
                description="Lees hoe Verkeers Support B.V. persoonsgegevens, formulierinzendingen en CV-uploadverwerking behandelt."
                path="/privacybeleid"
            />
            <Header />
            <PageHero
                ariaLabel="Privacybeleid van Verkeers Support B.V."
                eyebrow="Privacy & gegevensverwerking"
                title="Privacybeleid"
                description="Op deze pagina leest u welke gegevens wij ontvangen, waarom wij die verwerken en hoe wij contactaanvragen en sollicitaties beveiligen."
            />

            <section className="bg-background py-16 sm:py-24">
                <div className="container max-w-4xl">
                    <div className="rounded-[28px] border border-border/60 bg-card p-5 shadow-elegant sm:p-8 lg:p-10">
                        <p className="text-sm text-muted-foreground">
                            Laatst bijgewerkt: 15 april 2026
                        </p>
                        <p className="mt-4 text-base text-muted-foreground">
                            Verkeers Support B.V. verwerkt persoonsgegevens uitsluitend voor zakelijke communicatie, offerteaanvragen,
                            sollicitaties en beveiliging van onze website. Wij verkopen uw gegevens niet aan derden.
                        </p>

                        <div className="mt-10 space-y-8">
                            {sections.map((section) => (
                                <section key={section.title} className="space-y-4">
                                    <h2 className="text-2xl font-bold text-traffic-dark dark:text-white">{section.title}</h2>
                                    <ul className="space-y-3 pl-5 text-base text-muted-foreground">
                                        {section.items.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </div>

                        <section className="mt-10 space-y-4">
                            <h2 className="text-2xl font-bold text-traffic-dark dark:text-white">Uw rechten en contact</h2>
                            <p className="text-base text-muted-foreground">
                                U kunt een verzoek doen om uw gegevens in te zien, te corrigeren of te laten verwijderen.
                                Voor privacyvragen kunt u contact opnemen via{" "}
                                <a href="mailto:info@verkeersupport.nl" className="font-medium text-traffic-orange hover:text-traffic-orange/90">
                                    info@verkeersupport.nl
                                </a>.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
