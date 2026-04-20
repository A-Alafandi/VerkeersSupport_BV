import {
    Code2,
    Instagram,
    Linkedin,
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
    { label: "Vacatures", to: "/Vacatures" },
    { label: "Contact", hash: "contact" },
];

const services = [
    "Infra-verkeersregelaars",
    "Evenementenverkeer",
    "Bouwverkeersregelaars",
    "Calamiteitenservice",
];

const socialLinks = [
    { label: "Instagram", href: "https://instagram.com", icon: Instagram },
    { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { label: "TikTok", href: "https://tiktok.com", icon: TikTokIcon },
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
                <div className="grid grid-cols-1 items-start gap-y-12 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-x-12">
                    <div className="max-w-lg">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-traffic-orange focus-visible:ring-offset-2 focus-visible:ring-offset-traffic-dark"
                            aria-label="Ga naar home"
                        >
                            <span>
                <span className="block text-2xl font-bold tracking-tight text-white">
                  Verkeers<span className="text-traffic-orange">Support</span>
                </span>
                <span className="mt-1 block text-[11px] uppercase tracking-[0.22em] text-white/55">
                  Gecertificeerde verkeersregelaars
                </span>
              </span>
                        </Link>

                        <p className="mt-6 max-w-md text-sm leading-7 text-white/72 sm:text-[15px]">
                            Verkeers Support B.V. levert gecertificeerde verkeersregelaars en
                            professionele verkeersbegeleiding voor infra, evenementen en
                            calamiteiten door heel Nederland.
                        </p>
                        <div className="mt-6 flex gap-3">
                            {socialLinks.map(({ label, href, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={label}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all duration-200 hover:border-traffic-orange/40 hover:bg-traffic-orange/10 hover:text-traffic-orange"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-traffic-orange">
                            Navigatie
                        </h3>

                        <ul className="mt-6 space-y-3 pl-0">
                            {quickLinks.map((item) => (
                                <li key={item.label} className="list-none">
                                    {item.to ? (
                                        <Link
                                            to={item.to}
                                            className="inline-flex text-sm text-white/70 transition-all duration-200 hover:translate-x-1 hover:text-white"
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={`/#${item.hash}`}
                                            onClick={(e) => handleHashClick(e, item.hash!)}
                                            className="inline-flex text-sm text-white/70 transition-all duration-200 hover:translate-x-1 hover:text-white"
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-traffic-orange">
                            Diensten
                        </h3>

                        <ul className="mt-6 space-y-3 pl-0">
                            {services.map((item) => (
                                <li key={item} className="list-none text-sm text-white/70">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-traffic-orange">
                            Contact
                        </h3>

                        <div className="mt-6 space-y-4">
                            <ContactItem
                                icon={<Phone size={16} />}
                                label="Telefoon"
                                value="+31 6 17038632"
                                href="tel:+31617038632"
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
                                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-traffic-orange px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-traffic-orange/90"
                            >
                                Vraag offerte aan
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-white/10 pt-8">
                    <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-wrap items-center gap-4 text-xs text-white/50">
                            <span>
                                © {new Date().getFullYear()} Verkeers Support B.V. Alle rechten
                                voorbehouden.
                            </span>
                            <Link
                                to="/privacybeleid"
                                className="transition-colors duration-200 hover:text-white"
                            >
                                Privacybeleid
                            </Link>
                        </div>

                        <a
                            href="https://fandicode.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Website ontwikkeld door FandiCode"
                            className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-inherit no-underline transition-all duration-200 hover:border-traffic-orange/30 hover:bg-white/10"
                        >
                            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-traffic-orange/15 text-traffic-orange transition-colors duration-200 group-hover:bg-traffic-orange/25">
                                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span className="text-yellow-600 transition-colors duration-200 group-hover:text-yellow-600">
                                Digitale realisatie door{" "}
                                <span className="font-semibold text-yellow-600">FandiCode</span>
                            </span>
                        </a>
                    </div>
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
        className="group flex items-center gap-3 text-sm text-white/70 transition-colors duration-200 hover:text-white"
    >
    <span className="text-traffic-orange transition-transform duration-200 group-hover:scale-110">
      {icon}
    </span>

        <span className="min-w-0">
      <span className="mr-2 text-white/40">{label}</span>
      <span className="break-all sm:break-normal">{value}</span>
    </span>
    </a>
);

function TikTokIcon({
                        size = 18,
                        className,
                    }: {
    size?: number;
    className?: string;
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
            aria-hidden="true"
        >
            <path d="M14.71 3c.2 1.7 1.16 3.28 2.66 4.2a5.9 5.9 0 0 0 3.13.9v2.98a8.88 8.88 0 0 1-3.84-.95v5.42a6.56 6.56 0 1 1-6.56-6.56c.34 0 .67.03 1 .08v3.04a3.55 3.55 0 1 0 2.61 3.44V3h3Z" />
        </svg>
    );
}

export default Footer;
