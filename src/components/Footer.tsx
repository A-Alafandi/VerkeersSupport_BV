import {
    Code2,
    Mail,
    Phone,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

type QuickLink = {
    label: string;
    to?: string;
    hash?: string;
};

const quickLinks: QuickLink[] = [
    { label: "Home", to: "/" },
    { label: "Onze diensten", hash: "diensten" },
    { label: "Over ons", hash: "over-ons" },
    { label: "Opleiding", to: "/opleiding" },
    { label: "Vacatures", to: "/vacatures" },
    { label: "Contact", hash: "contact" },
];

const services = [
    "Infra-verkeersregelaars",
    "Evenementenverkeer",
    "Bouwverkeersregelaars",
    "Calamiteitenservice",
];

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleHashClick = (
        event: MouseEvent<HTMLAnchorElement>,
        hash: string
    ) => {
        if (location.pathname === "/") {
            event.preventDefault();

            const target = document.getElementById(hash);
            if (!target) return;

            const headerOffset = 96;
            const top =
                target.getBoundingClientRect().top + window.scrollY - headerOffset;

            window.history.replaceState(null, "", `/#${hash}`);
            window.scrollTo({
                top,
                behavior: "smooth",
            });
            return;
        }

        event.preventDefault();
        navigate(`/#${hash}`);
    };

    return (
        <footer className="w-full border-t border-white/10 bg-traffic-dark/95 text-white backdrop-blur-md">
            <div className="container px-4 py-14 sm:py-16 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">

                    {/* Brand */}
                    <div className="max-w-lg">
                        <Link to="/" className="inline-flex items-center gap-4">
                            <span>
                                <span className="block text-2xl font-bold text-white">
                                    Verkeers<span className="text-traffic-orange">Support</span>
                                </span>
                                <span className="mt-1 block text-[11px] uppercase tracking-[0.22em] text-white/55">
                                    Gecertificeerde verkeersregelaars
                                </span>
                            </span>
                        </Link>

                        <p className="mt-6 text-sm leading-7 text-white/70">
                            Verkeers Support B.V. levert gecertificeerde verkeersregelaars en
                            professionele verkeersbegeleiding voor infra, evenementen en calamiteiten door heel Nederland.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-traffic-orange">
                            Navigatie
                        </h3>

                        <ul className="mt-6 space-y-3">
                            {quickLinks.map((item) => (
                                <li key={item.label}>
                                    {item.to ? (
                                        <Link
                                            to={item.to}
                                            className="text-sm text-white/70 hover:text-white transition"
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={`/#${item.hash}`}
                                            onClick={(e) => handleHashClick(e, item.hash!)}
                                            className="text-sm text-white/70 hover:text-white transition"
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-traffic-orange">
                            Diensten
                        </h3>

                        <ul className="mt-6 space-y-3 text-sm text-white/70">
                            {services.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-traffic-orange">
                            Contact
                        </h3>

                        <div className="mt-6 space-y-4">

                            {/* Main phone */}
                            <ContactItem
                                icon={<Phone size={16} />}
                                label="Telefoon "
                                value="+31 6 17038632"
                                href="tel:+31617038632"
                            />

                            {/* Opleiding phone */}
                            <ContactItem
                                icon={<Phone size={16} />}
                                label="Opleiding"
                                value="+31 6 38444777"
                                href="tel:+31638444777"
                            />
                            <ContactItem
                                icon={<Phone size={16} />}
                                label="Opleiding "
                                value="+31 6 34550322"
                                href="+31 6 34550322"
                            />

                            <ContactItem
                                icon={<Mail size={16} />}
                                label="E-mail"
                                value="info@verkeersupport.nl"
                                href="mailto:info@verkeersupport.nl"
                            />
                        </div>

                        <div className="mt-6">
                            <a
                                href="/#contact"
                                onClick={(e) => handleHashClick(e, "contact")}
                                className="inline-flex items-center justify-center rounded-xl bg-traffic-orange px-5 py-3 text-sm font-semibold text-white hover:bg-traffic-orange/90"
                            >
                                Vraag offerte aan
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 border-t border-white/10 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    <span className="text-xs text-white/50">
                        © {new Date().getFullYear()} Verkeers Support B.V. Alle rechten voorbehouden.
                    </span>

                    {/* Credit */}
                    <a
                        href="https://fandicode.com"
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/60 hover:bg-white/[0.08] transition"
                    >
                        <span className="text-white/40 group-hover:text-white">
                            Website door
                        </span>

                        <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-amber-400 transition">
                            <Code2 className="h-3.5 w-3.5" />
                            FandiCode
                        </span>
                    </a>
                </div>
            </div>
        </footer>
    );
};

const ContactItem = ({
                         icon,
                         label,
                         value,
                         href,
                     }: {
    icon: ReactNode;
    label: string;
    value: string;
    href: string;
}) => (
    <a
        href={href}
        className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition"
    >
        <span className="text-traffic-orange">{icon}</span>
        <span>
            <span className="text-white/40 mr-2">{label}</span>
            {value}
        </span>
    </a>
);

export default Footer;