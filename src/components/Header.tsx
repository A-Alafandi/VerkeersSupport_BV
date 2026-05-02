import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";

type NavItem = { label: string; to?: string; hash?: string };

const NAV: NavItem[] = [
    { label: "Home", to: "/" },
    { label: "Diensten", hash: "diensten" },
    { label: "Over ons", hash: "over-ons" },
    { label: "Opleiding", to: "/opleiding" },
    { label: "Vacatures", to: "/vacatures" },
    { label: "Contact", hash: "contact" },
];

const SECTION_IDS = ["diensten", "over-ons", "contact"];

const Header = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const location = useLocation();

    const isHome = location.pathname === "/";
    const useSolidHeader = !isHome || scrolled || mobileOpen;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const dark = saved === "dark";
        setIsDark(dark);
        document.documentElement.classList.toggle("dark", dark);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname, location.hash]);

    useEffect(() => {
        if (!isHome) {
            setActiveSection("");
            return;
        }

        const sections = SECTION_IDS
            .map((id) => document.getElementById(id))
            .filter(Boolean) as HTMLElement[];

        if (!sections.length) return;

        const updateActiveSection = () => {
            const scrollY = window.scrollY;
            const offset = 120;

            if (scrollY < 80) {
                setActiveSection("");
                window.history.replaceState(null, "", "/");
                return;
            }

            let current = "";

            for (const section of sections) {
                const top = section.offsetTop - offset;
                const bottom = top + section.offsetHeight;

                if (scrollY >= top && scrollY < bottom) {
                    current = section.id;
                    break;
                }
            }

            setActiveSection(current);

            if (current) {
                window.history.replaceState(null, "", `/#${current}`);
            }
        };

        updateActiveSection();
        window.addEventListener("scroll", updateActiveSection, { passive: true });
        window.addEventListener("resize", updateActiveSection);

        return () => {
            window.removeEventListener("scroll", updateActiveSection);
            window.removeEventListener("resize", updateActiveSection);
        };
    }, [isHome]);

    const toggleTheme = () => {
        const next = !isDark;
        setIsDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
    };

    const isActiveLink = (item: NavItem) => {
        if (item.to === "/") {
            return location.pathname === "/" && activeSection === "";
        }

        if (item.to) {
            return location.pathname.toLowerCase() === item.to.toLowerCase();
        }

        return isHome && activeSection === item.hash;
    };

    const onAnchorClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        hash: string
    ) => {
        if (location.pathname === "/") {
            e.preventDefault();

            const target = document.getElementById(hash);
            if (!target) return;

            const headerOffset = 96;
            const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

            setActiveSection(hash);
            window.history.replaceState(null, "", `/#${hash}`);

            window.scrollTo({
                top,
                behavior: "smooth",
            });

            setMobileOpen(false);
        }
    };

    const anchorHref = (hash: string) =>
        location.pathname === "/" ? `#${hash}` : `/#${hash}`;

    const desktopLinkBase =
        "relative inline-flex items-center rounded-lg px-3 py-2 text-sm xl:text-base font-medium transition-colors duration-200";
    const desktopLinkColor = useSolidHeader
        ? "text-foreground hover:bg-traffic-orange hover:text-white"
        : "text-white/85 hover:bg-traffic-orange hover:text-white";
    const activeDesktopLink =
        "text-traffic-orange after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:rounded-full after:bg-traffic-orange";

    const themeButtonClass = useSolidHeader
        ? "text-foreground hover:bg-muted"
        : "text-white hover:bg-white/10";

    const mobileMenuClass = useSolidHeader
        ? "bg-background text-foreground border-border"
        : "bg-traffic-dark/95 text-white border-white/10";

    return (
        <header
            className={`fixed top-0 left-0 z-[100] w-full transition-all duration-300 ${
                useSolidHeader
                    ? "border-b border-border bg-background shadow-md backdrop-blur-sm"
                    : "border-b border-white/10 bg-traffic-dark/85 backdrop-blur-md"
            }`}
        >
            <div className="container py-3">
                <div className="flex items-center justify-between gap-3 lg:gap-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <Link
                            to="/"
                            className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <BrandMark
                                size={34}
                                className={`shrink-0 transition-colors duration-300 ${
                                    useSolidHeader ? "text-foreground" : "text-white"
                                }`}
                            />
                            <span
                                className={`truncate text-lg font-extrabold sm:text-xl xl:text-2xl ${
                                    useSolidHeader ? "text-foreground" : "text-white"
                                }`}
                            >
                                Verkeers<span className="text-traffic-orange">Support</span>
                            </span>
                        </Link>

                        <a
                            href="tel:+31617038632"
                            aria-label="Bel ons: +31 6 17038632"
                            className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-traffic-orange transition-colors hover:bg-traffic-orange hover:text-white lg:hidden"
                        >
                            <Phone className="h-4 w-4 shrink-0" />
                            {/* Hide number text on xs so it doesn't crowd the brand name */}
                            <span className="hidden text-xs font-semibold sm:inline sm:text-sm">+31 6 17038632</span>
                        </a>
                    </div>

                    <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
                        {NAV.map((item) =>
                            item.to ? (
                                <Link
                                    key={item.label}
                                    to={item.to}
                                    onClick={() => setMobileOpen(false)}
                                    className={`${desktopLinkBase} ${desktopLinkColor} ${
                                        isActiveLink(item) ? activeDesktopLink : ""
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <a
                                    key={item.label}
                                    href={anchorHref(item.hash!)}
                                    onClick={(e) => onAnchorClick(e, item.hash!)}
                                    className={`${desktopLinkBase} ${desktopLinkColor} ${
                                        isActiveLink(item) ? activeDesktopLink : ""
                                    }`}
                                >
                                    {item.label}
                                </a>
                            )
                        )}

                        <a
                            href="tel:+31617038632"
                            className={`${desktopLinkBase} ${desktopLinkColor} ml-2 gap-2`}
                        >
                            <Phone className="h-4 w-4 shrink-0" />
                            +31 6 17038632
                        </a>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label={
                                isDark
                                    ? "Schakel naar licht thema"
                                    : "Schakel naar donker thema"
                            }
                            className={themeButtonClass}
                        >
                            {isDark ? (
                                <Sun className="h-5 w-5" />
                            ) : (
                                <Moon className="h-5 w-5" />
                            )}
                        </Button>
                    </nav>

                    <button
                        className={`rounded-md p-2 lg:hidden ${
                            useSolidHeader ? "text-foreground" : "text-white"
                        }`}
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label="Menu openen/sluiten"
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-menu"
                    >
                        {mobileOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>

                {mobileOpen && (
                    <nav
                        id="mobile-menu"
                        className={`mt-4 space-y-2 rounded-xl border p-4 animate-in fade-in-0 slide-in-from-top-2 duration-200 ease-out lg:hidden ${mobileMenuClass}`}
                    >
                        {NAV.map((item) =>
                            item.to ? (
                                <Link
                                    key={item.label}
                                    to={item.to}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block w-full rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                                        isActiveLink(item)
                                            ? "bg-traffic-orange/10 text-traffic-orange"
                                            : "text-inherit hover:bg-white/5"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <a
                                    key={item.label}
                                    href={anchorHref(item.hash!)}
                                    onClick={(e) => onAnchorClick(e, item.hash!)}
                                    className={`block w-full rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                                        isActiveLink(item)
                                            ? "bg-traffic-orange/10 text-traffic-orange"
                                            : "text-inherit hover:bg-white/5"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            )
                        )}

                        <Button
                            variant="orange"
                            className="mt-2 w-full gap-2"
                            asChild
                        >
                            <a href="tel:+31617038632">
                                <Phone className="h-5 w-5" />
                                Telefoon +31 6 17038632
                            </a>
                        </Button>

                        <Button
                            variant="ghost"
                            onClick={toggleTheme}
                            aria-label={
                                isDark
                                    ? "Schakel naar licht thema"
                                    : "Schakel naar donker thema"
                            }
                            className={`mt-2 flex w-full justify-center ${themeButtonClass}`}
                        >
                            {isDark ? (
                                <Sun className="h-5 w-5" />
                            ) : (
                                <Moon className="h-5 w-5" />
                            )}
                        </Button>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
