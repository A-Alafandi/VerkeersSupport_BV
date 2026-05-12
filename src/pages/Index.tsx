import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Clients from '@/components/Clients';
import Features from '@/components/Features';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import { SEO, SITE_NAME, SITE_URL } from "@/components/SEO";

const Index = () => {
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: `${SITE_URL}/`,
        },
        {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#localbusiness`,
            name: SITE_NAME,
            url: SITE_URL,
            telephone: "+31 6 17038632",
            email: "info@verkeersupport.nl",
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/android-chrome-192x192.png`,
                width: 192,
                height: 192,
            },
            image: {
                "@type": "ImageObject",
                url: `${SITE_URL}/og-image.png`,
                width: 1200,
                height: 800,
            },
            areaServed: {
                "@type": "Country",
                name: "Nederland",
            },
            description:
                "Verkeers Support B.V. levert gecertificeerde verkeersregelaars, verkeersbegeleiding en tijdelijke verkeersmaatregelen door heel Nederland.",
            openingHours: "Mo-Su 00:00-23:59",
            address: {
                "@type": "PostalAddress",
                addressCountry: "NL",
            },
            knowsAbout: [
                "verkeersregelaars",
                "verkeersbegeleiding",
                "verkeersmaatregelen",
                "verkeersveiligheid",
                "evenementen verkeer regelen",
            ],
            sameAs: [`${SITE_URL}/`],
        },
        {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Verkeersregelaars, verkeersbegeleiding en verkeersmaatregelen",
            provider: { "@id": `${SITE_URL}/#localbusiness` },
            areaServed: {
                "@type": "Country",
                name: "Nederland",
            },
            description:
                "Verkeers Support B.V. verzorgt gecertificeerde verkeersregelaars voor infra, evenementen, verkeersmaatregelen en calamiteiten.",
        },
    ];

    return (
        <div className="min-h-screen bg-background font-sans">
            <SEO
                title="Verkeers Support B.V. | Gecertificeerde verkeersregelaars in Nederland"
                description="Verkeers Support B.V. levert gecertificeerde verkeersregelaars en verkeersbegeleiding voor verkeersmaatregelen, evenementen en calamiteiten. Verkeersregelaar inhuren? Wij zijn landelijk inzetbaar."
                path="/"
                jsonLd={jsonLd}
            />
            <Header />
            <main>
                <Hero />
                <Services />
                <Clients />
                <Features />
                <ContactForm />
            </main>
            <Footer />
        </div>
    );
};

export default Index;
