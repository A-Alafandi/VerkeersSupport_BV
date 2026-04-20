import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PartyPopper, HardHat, MapPin, Users, ShieldCheck } from "lucide-react";
import type { ComponentType } from "react";

type ServiceItem = {
    title: string;
    description: string;
    icon?: ComponentType<{ className?: string }>;
    color: string;
};

const serviceIconColor = "bg-yellow-500";

const services: ServiceItem[] = [
    {
        title: "Infra-verkeersregelaars",
        description:
            "Deskundige inzet bij wegenbouw en infrastructurele werkzaamheden: veilig afsluiten, omleiden en doorstroming borgen.",
        icon: HardHat,
        color: serviceIconColor,
    },
    {
        title: "Evenementen-verkeersregelaars",
        description:
            "Gastvrije ontvangst en duidelijke aansturing bij festivals, sport en markten—voor een positieve bezoekerservaring.",
        icon: PartyPopper,
        color: serviceIconColor,
    },
    {
        title: "Bouwplaats-begeleiding",
        description:
            "Veiligheid op en rond de bouw: transportgeleiding, looproutes, signalering en samenwerking met BHV en uitvoerders.",
        icon: MapPin,
        color: serviceIconColor,
    },
    {
        title: "Calamiteitenservice",
        description:
            "Snel opschalen bij storingen of incidenten. Reserve-inzet en flexibele ploegvorming binnen korte tijd.",
        icon: ShieldCheck,
        color: serviceIconColor,
    },
    {
        title: "Parkeerregelaars",
        description:
            "Efficiënt parkeren met een vriendelijk gezicht. Minder wachtrijen, duidelijkheid voor bezoekers en hulpdiensten.",
        icon: Users,
        color: serviceIconColor,
    },
];

const Services = () => {
    const topRow = services.slice(0, 3);
    const bottomRow = services.slice(3);

    const renderCard = (service: ServiceItem, index: number) => {
        const IconComponent = service.icon;

        return (
            <Card
                key={service.title}
                className="border-0 rounded-xl shadow-elegant bg-white dark:bg-traffic-dark/10 transition-none motion-safe:animate-fade-in h-full"
                style={{ animationDelay: `${index * 100}ms` }}
            >
                <CardHeader className="text-center">
                    <div
                        className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-glow dark:bg-opacity-90 overflow-hidden`}
                    >
                        {IconComponent ? (
                            <IconComponent className="w-7 h-7 text-white" aria-hidden="true" />
                        ) : null}
                    </div>
                    <CardTitle className="text-lg sm:text-xl text-traffic-dark dark:text-white">
                        {service.title}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="text-muted-foreground dark:text-white/80 text-sm sm:text-base text-center">
                        {service.description}
                    </CardDescription>
                </CardContent>
            </Card>
        );
    };

    return (
        <section id="diensten" className="py-16 sm:py-24 bg-white dark:bg-traffic-dark/90">
            <div className="container">
                <div className="text-center mb-12 max-w-3xl mx-auto motion-safe:animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-traffic-dark dark:text-white mb-4 tracking-tight">
                        Onze verkeersdiensten
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-white/80 max-w-3xl mx-auto leading-relaxed">
                        Verkeers Support B.V. verzorgt verkeersregelaars, verkeersbegeleiding en verkeersmaatregelen
                        voor infrastructurele projecten, bouwlocaties en evenementen. Altijd met focus op
                        verkeersveiligheid, doorstroming en een professionele uitvoering.
                    </p>
                </div>

                <div className="space-y-6 sm:space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                        {topRow.map((service, index) => renderCard(service, index))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 sm:gap-8 xl:max-w-[66.666%] xl:mx-auto">
                        {bottomRow.map((service, index) => renderCard(service, index + topRow.length))}
                    </div>
                </div>

                <div className="text-center mt-12 motion-safe:animate-fade-in [animation-delay:900ms]">
                    <Button
                        size="xl"
                        className="btn bg-traffic-orange hover:bg-traffic-orange/90 text-white font-bold shadow-glow hover:shadow-elegant transition-all duration-300 px-6 sm:px-10 py-3 sm:py-5 min-h-[44px]"
                        asChild
                        aria-label="Vraag direct een offerte aan voor verkeersregelaars"
                    >
                        <a href="#contact">Vraag direct een offerte aan voor verkeersregelaars</a>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Services;
