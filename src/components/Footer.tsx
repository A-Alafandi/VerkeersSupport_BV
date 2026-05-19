import { Code2, Mail, Phone, Linkedin } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { ReactNode, MouseEvent } from "react";

type QuickLink = { label: string; to?: string; hash?: string };

const quickLinks: QuickLink[] = [
    { label: "Home", to: "/" },
    { label: "Onze diensten", hash: "diensten" },
    { label: "Over ons", hash: "over-ons" },
    { label: "Opleiding", to: "/opleiding" },
    { label: "Vacatures", to: "/vacatures" },
    { label: "Contact", hash: "contact" },
];

const socialLinks = [
    {
        label: "Facebook",
        href: "https://www.facebook.com/share/1E1QkjdnbN/?mibextid=wwXIfr",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.887v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
            </svg>
        ),
    },
    {
        label: "TikTok",
        href: "https://www.tiktok.com/@verkeer.support?_r=1&_t=ZG-95rnnCypGEL",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.27 8.27 0 0 0 4.84 1.54V7a4.85 4.85 0 0 1-1.08-.31z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/verkeerssupoort?igsh=MW1vaGlhMHQzdzlkbw%3D%3D&utm_source=qr",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/verkeers-support-bv/",
        icon: <Linkedin className="h-5 w-5" aria-hidden="true" />,
    },
];

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleHashClick = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
        if (location.pathname === "/") {
            event.preventDefault();
            const target = document.getElementById(hash);
            if (!target) return;
            const top = target.getBoundingClientRect().top + window.scrollY - 96;
            window.history.replaceState(null, "", `/#${hash}`);
            window.scrollTo({ top, behavior: "smooth" });
            return;
        }
        event.preventDefault();
        navigate(`/#${hash}`);
    };

    return (
        <footer className="w-full border-t border-white/10 bg-traffic-dark/95 text-white backdrop-blur-md">
            <div className="container px-4 py-14 sm:py-16 lg:px-8 lg:py-20">

                {/* Top accent line */}
                <div className="mb-12 h-px w-full bg-gradient-to-r from-transparent via-traffic-orange/40 to-transparent" />

                <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10 xl:gap-x-14">

                    {/* Col 1 — Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link to="/" className="inline-flex items-center gap-3 group">
                            <BrandMark
                                size={40}
                                className="shrink-0 text-white transition-opacity group-hover:opacity-80"
                            />
                            <span>
                                <span className="block text-2xl font-extrabold tracking-tight text-white transition group-hover:text-white/90">
                                    Verkeers<span className="text-traffic-orange">Support</span>
                                </span>
                                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.26em] text-white/40">
                                    Gecertificeerde verkeersregelaars
                                </span>
                            </span>
                        </Link>

                        <p className="mt-5 text-sm leading-7 text-white/60">
                            Verkeers Support B.V. levert gecertificeerde verkeersregelaars en professionele verkeersbegeleiding voor infra, evenementen en calamiteiten door heel Nederland.
                        </p>

                        <div className="mt-7">
                            <Button asChild variant="orange" className="rounded-xl">
                                <a href="/#contact" onClick={(e) => handleHashClick(e, "contact")}>
                                    Vraag offerte aan
                                </a>
                            </Button>
                        </div>
                    </div>

                    {/* Col 2 — Navigatie */}
                    <div>
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-traffic-orange">
                            Navigatie
                        </h3>
                        <ul className="mt-5 list-none space-y-2.5 p-0 m-0">
                            {quickLinks.map((item) => (
                                <li key={item.label}>
                                    {item.to ? (
                                        <Link
                                            to={item.to}
                                            className="block text-sm text-white/60 transition-colors hover:text-white"
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={`/#${item.hash}`}
                                            onClick={(e) => handleHashClick(e, item.hash!)}
                                            className="block text-sm text-white/60 transition-colors hover:text-white"
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 — Contact */}
                    <div>
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-traffic-orange">
                            Contact
                        </h3>
                        <div className="mt-5 space-y-3.5">
                            <ContactItem icon={<Phone size={14} aria-hidden="true" />} label="Algemeen"  value="+31 6 17038632"    href="tel:+31617038632" />
                            <ContactItem icon={<Phone size={14} aria-hidden="true" />} label="Opleiding" value="+31 6 38444777"    href="tel:+31638444777" />
                            <ContactItem icon={<Phone size={14} aria-hidden="true" />} label="Spoed"     value="+31 6 34550322"    href="tel:+31634550322" />
                            <ContactItem icon={<Mail  size={14} aria-hidden="true" />} label="E-mail"    value="info@verkeersupport.nl" href="mailto:info@verkeersupport.nl" />
                        </div>
                    </div>

                    {/* Col 4 — Socials */}
                    <div>
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-traffic-orange">
                            Volg ons
                        </h3>
                        <p className="mt-3 text-xs leading-5 text-white/45">
                            Blijf op de hoogte via onze sociale kanalen.
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-3">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Volg ons op ${s.label}`}
                                    className="group flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-white/60 transition-all hover:border-traffic-orange/50 hover:bg-traffic-orange/10 hover:text-white"
                                >
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/8 text-white/60 transition-colors group-hover:bg-traffic-orange group-hover:text-white">
                                        {s.icon}
                                    </span>
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Bottom bar */}
                <div className="mt-14 border-t border-white/8 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
                        <span className="text-xs text-white/40">
                            © {new Date().getFullYear()} Verkeers Support B.V. Alle rechten voorbehouden.
                        </span>
                        <span className="hidden sm:block text-white/15">·</span>
                        <span className="text-xs text-white/50">
                            KvK: 42033133 &nbsp;· &nbsp; BTW: NL869398684B01 &nbsp;· &nbsp; IBAN: NL29 ASNB 8853 8108 58 &nbsp;
                        </span>
                    </div>

                    <a
                        href="https://fandicode.com"
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/50 transition hover:bg-white/[0.08] sm:self-auto"
                    >
                        <span className="text-white/35 group-hover:text-white/70">Website door</span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-white transition group-hover:text-amber-400">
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
        className="group flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
    >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-traffic-orange transition-colors group-hover:bg-traffic-orange group-hover:text-white">
            {icon}
        </span>
        <span>
            <span className="mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/30">{label}</span>
            <span className="block text-xs text-white/70 group-hover:text-white">{value}</span>
        </span>
    </a>
);

export default Footer;
