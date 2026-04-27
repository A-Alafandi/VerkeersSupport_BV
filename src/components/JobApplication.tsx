import { useMemo, useRef, useState, type FormEvent } from "react";
import type React from "react";
import {
    AlertCircle,
    BriefcaseBusiness,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    Upload,
    User,
    ArrowRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import TurnstileWidget from "@/components/TurnstileWidget";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

// --- Constants & Helpers ---
const EMAIL_PATTERN = "^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$";
const PHONE_PATTERN = "^(\\+|00)?[0-9][0-9\\s()\\-]{7,16}[0-9]$";

const isValidPdfFile = (selectedFile: File) => {
    const lowerName = selectedFile.name.toLowerCase();
    return (
        selectedFile.size <= 5 * 1024 * 1024 &&
        lowerName.endsWith(".pdf") &&
        selectedFile.type === "application/pdf"
    );
};

const isAtLeast18 = (dateOfBirth: string) => {
    if (!dateOfBirth) return false;
    const birthDate = new Date(`${dateOfBirth}T00:00:00`);
    if (Number.isNaN(birthDate.getTime())) return false;
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const hasHadBirthdayThisYear =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
            today.getDate() >= birthDate.getDate());
    if (!hasHadBirthdayThisYear) age -= 1;
    return age >= 18;
};

const formatSubmissionOrigin = () => {
    if (typeof window === "undefined") return "Website";
    const host = window.location.hostname;
    const isLocal =
        host === "localhost" ||
        host === "127.0.0.1" ||
        host.startsWith("10.") ||
        host.startsWith("192.168.") ||
        /^172\.(1[6-9]|2\d|3[0-1])\./.test(host);
    if (isLocal) return "Lokale testomgeving";
    return window.location.origin.replace(/^https?:\/\//, "");
};

export default function JobApplication() {
    const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? "";
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [turnstileToken, setTurnstileToken] = useState("");
    const [turnstileResetKey, setTurnstileResetKey] = useState(0);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [formValues, setFormValues] = useState({
        name: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        location: "",
        experience: "",
        motivation: "",
        website: "",
    });

    const isFormReady = useMemo(
        () =>
            formValues.name.trim().length >= 2 &&
            new RegExp(EMAIL_PATTERN).test(formValues.email.trim()) &&
            new RegExp(PHONE_PATTERN).test(formValues.phone.trim()) &&
            isAtLeast18(formValues.dateOfBirth) &&
            formValues.location.trim().length >= 2 &&
            formValues.experience.trim().length >= 20 &&
            formValues.website.trim() === "" &&
            turnstileToken.length > 0 &&
            (!file || isValidPdfFile(file)),
        [formValues, turnstileToken, file]
    );

    const resetFormState = () => {
        setErrors({});
        setErrorMessage("");
        setFormValues({ name: "", email: "", phone: "", dateOfBirth: "", location: "", experience: "", motivation: "", website: "" });
        setFile(null);
        setTurnstileToken("");
        setTurnstileResetKey((current) => current + 1);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const validateForm = () => {
        const next: Record<string, string> = {};
        if (formValues.name.trim().length < 2) next.name = "Naam is te kort.";
        if (!new RegExp(EMAIL_PATTERN).test(formValues.email.trim())) next.email = "Ongeldig e-mailadres.";
        if (!new RegExp(PHONE_PATTERN).test(formValues.phone.trim())) next.phone = "Ongeldig telefoonnummer.";
        if (!formValues.dateOfBirth) next.dateOfBirth = "Geboortedatum verplicht.";
        else if (!isAtLeast18(formValues.dateOfBirth)) next.dateOfBirth = "Minimaal 18 jaar vereist.";
        if (formValues.location.trim().length < 2) next.location = "Woonplaats verplicht.";
        if (formValues.experience.trim().length < 20) next.experience = "Beschrijf uw ervaring uitgebreider.";
        if (file && !isValidPdfFile(file)) next.file = "Selecteer een geldige PDF (max. 5MB).";
        if (!turnstileToken) next.turnstile = "Bevestig dat u geen robot bent.";
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormValues(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });

        if (name === "dateOfBirth" && value.length === 10) {
            if (!isAtLeast18(value)) {
                toast.error("Te jong om te solliciteren", {
                    id: "age-check",
                    description: "Je moet minimaal 18 jaar oud zijn om je sollicitatie in te dienen.",
                    duration: 6000,
                    icon: "🚫",
                });
            } else {
                toast.dismiss("age-check");
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (selected && isValidPdfFile(selected)) {
            setFile(selected);
            setErrors(prev => { const n = { ...prev }; delete n.file; return n; });
        } else {
            setFile(null);
            setErrors(prev => ({ ...prev, file: "Selecteer een geldige PDF (max. 5MB)." }));
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!validateForm()) return;
        setSubmitting(true);
        try {
            const payload = new FormData();
            Object.entries(formValues).forEach(([key, val]) => payload.append(key, val.trim()));
            payload.append("turnstileToken", turnstileToken);
            payload.append("submissionOrigin", formatSubmissionOrigin());
            if (file) payload.append("cv", file);

            const response = await fetch("/api/job-application", { method: "POST", body: payload });
            const result = (await response.json()) as { success?: boolean; message?: string };
            if (!response.ok || !result.success) throw new Error(result.message || "Fout bij verzenden.");
            setSubmitted(true);
            resetFormState();
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : "Er is iets misgegaan.");
            setTurnstileResetKey(c => c + 1);
            setTurnstileToken("");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a]">
            <SEO
                title="Vacature Verkeersregelaar | Verkeers Support B.V."
                description="Word verkeersregelaar bij Verkeers Support B.V. Geen ervaring nodig – wij leiden je op. Solliciteer direct en maak deel uit van een professioneel team dat landelijk actief is."
                path="/vacatures"
            />
            <Header />

            <main className="relative overflow-hidden">
                {/* Background Decor (Matching ContactForm) */}
                <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-traffic-orange/5 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />

                <PageHero
                    eyebrow="Word onderdeel van ons team"
                    title={<span>Bouw mee aan de <span className="text-traffic-orange italic">veiligheid</span> van morgen</span>}
                    description="Wij zoeken gemotiveerde verkeersregelaars die representatief zijn en graag buiten werken. Geen ervaring? Wij leiden je op."
                    ariaLabel="Vacature voor verkeersregelaar"
                />

                <section className="container relative z-10 py-14 sm:py-20 lg:py-24">
                    <Card className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-none bg-white/80 shadow-2xl backdrop-blur-xl dark:bg-white/5">
                        <CardContent className="p-0">
                            <div className="flex flex-col lg:flex-row">

                                {/* Left Column: Narrative Pane (Matching ContactForm Sidebar Style) */}
                                <div className="relative w-full bg-traffic-dark/95 p-6 text-white sm:p-8 lg:w-[40%] lg:p-10">
                                    <div className="relative z-10 space-y-8">
                                        <div className="space-y-4">
                                            <h2 className="text-3xl font-black text-white lg:text-4xl leading-tight">
                                                Klaar om aan de slag te <span className="text-traffic-orange italic">gaan?</span>
                                            </h2>
                                            <p className="text-slate-400 leading-relaxed">
                                                Bij Verkeers Support B.V. sta je in de frontlinie van mobiliteit. We zoeken mensen die verantwoordelijkheid durven nemen.
                                            </p>
                                        </div>

                                        {/* Benefits Grid */}
                                        <div className="space-y-6">
                                            {[
                                                { title: "Maak Impact", desc: "Zorg voor veiligheid bij infra-projecten.", icon: ShieldCheck },
                                                { title: "Jouw Regie", desc: "Flexibele diensten die bij jou passen.", icon: Clock3 },
                                                { title: "Blijf Leren", desc: "Wij investeren in jouw opleiding.", icon: BriefcaseBusiness }
                                            ].map((item, i) => (
                                                <div key={i} className="group flex items-center gap-4">
                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-traffic-orange/10 text-traffic-orange transition-colors group-hover:bg-traffic-orange group-hover:text-white">
                                                        <item.icon className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{item.title}</p>
                                                        <p className="text-base text-white opacity-90">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                    </div>

                                    {/* Decorative Pattern Overlay (Matching ContactForm) */}
                                    <div className="absolute inset-0 z-0 opacity-20 [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none"
                                         style={{ backgroundImage: 'radial-gradient(#ff6b00 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
                                </div>

                                {/* Right Column: Form Pane */}
                                <div className="w-full p-6 sm:p-8 lg:w-[60%] lg:p-10">
                                    {submitted ? (
                                        <div className="flex h-full flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30">
                                                <CheckCircle2 className="h-10 w-10" />
                                            </div>
                                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white leading-tight">Sollicitatie Ontvangen!</h3>
                                            <p className="mt-4 text-slate-600 dark:text-slate-400">Bedankt voor je interesse. We nemen binnen 3 werkdagen contact met je op.</p>
                                            <Button variant="outline" onClick={() => setSubmitted(false)} className="mt-8 rounded-xl border-traffic-orange text-traffic-orange hover:bg-traffic-orange hover:text-white transition-all">
                                                Nieuwe sollicitatie
                                            </Button>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-8">
                                            {/* Form Group 1 */}
                                            <div className="space-y-5">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs font-black text-traffic-orange/40 uppercase tracking-widest">Persoonlijke Gegevens</span>
                                                    <div className="h-px flex-1 bg-slate-100 dark:bg-white/5" />
                                                </div>
                                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                                    <FormInput label="Naam" name="name" icon={<User className="h-4 w-4" />} value={formValues.name} onChange={handleInputChange} placeholder="Jan de Vries" required error={errors.name} />
                                                    <FormInput label="E-mail" name="email" type="email" icon={<Mail className="h-4 w-4" />} value={formValues.email} onChange={handleInputChange} placeholder="jan@voorbeeld.nl" required error={errors.email} />
                                                    <FormInput label="Telefoonnummer" name="phone" type="tel" icon={<Phone className="h-4 w-4" />} value={formValues.phone} onChange={handleInputChange} placeholder="+31 6 12345678" required error={errors.phone} />
                                                    <FormInput label="Geboortedatum" name="dateOfBirth" type="date" icon={<CalendarDays className="h-4 w-4" />} value={formValues.dateOfBirth} onChange={handleInputChange} required error={errors.dateOfBirth} />
                                                    <div className="md:col-span-2">
                                                        <FormInput label="Woonplaats" name="location" icon={<MapPin className="h-4 w-4" />} value={formValues.location} onChange={handleInputChange} placeholder="Bijv. Amsterdam" required error={errors.location} />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Form Group 2 */}
                                            <div className="space-y-5">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs font-black text-traffic-orange/40 uppercase tracking-widest">Motivatiebrief </span>
                                                    <div className="h-px flex-1 bg-slate-100 dark:bg-white/5" />
                                                </div>
                                                <FormTextarea label="Vertel ons over je werkervaring en expertise" name="experience" value={formValues.experience} onChange={handleInputChange} placeholder="Eerdere werkervaring of relevante vaardigheden..." minLength={20} required error={errors.experience} />
                                            </div>

                                            {/* Form Group 3: File Upload */}
                                            <div className="space-y-5">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs font-black text-traffic-orange/40 uppercase tracking-widest">CV Upload <span className="normal-case font-normal text-slate-400">(optioneel)</span></span>
                                                    <div className="h-px flex-1 bg-slate-100 dark:bg-white/5" />
                                                </div>
                                                <label
                                                    htmlFor="cv-upload"
                                                    className={`group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-2xl border-2 border-dashed p-8 text-center transition-all sm:p-10 focus-within:ring-2 focus-within:ring-traffic-orange focus-within:ring-offset-2 ${file ? "border-green-500/50 bg-green-50/30 dark:bg-green-900/10" : "border-slate-200 hover:border-traffic-orange/50 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5"}`}
                                                >
                                                    <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${file ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-500 dark:bg-white/5"}`}>
                                                        {file ? <CheckCircle2 className="h-8 w-8" /> : <Upload className="h-8 w-8" />}
                                                    </div>
                                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{file ? file.name : "Klik om je CV te uploaden"}</p>
                                                    <p className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">Alleen PDF, max 5 MB</p>
                                                    <input
                                                        id="cv-upload"
                                                        ref={fileInputRef}
                                                        type="file"
                                                        accept=".pdf"
                                                        className="sr-only"
                                                        onChange={handleFileChange}
                                                        aria-label="CV uploaden als PDF"
                                                    />
                                                </label>
                                                {errors.file && <p className="text-xs text-red-500 font-medium">{errors.file}</p>}
                                            </div>

                                            {/* Submission Area */}
                                            <div className="space-y-5 border-t border-slate-100 pt-6 dark:border-white/5 sm:pt-8">
                                                {errorMessage && (
                                                    <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
                                                        <AlertCircle className="h-4 w-4" /> {errorMessage}
                                                    </div>
                                                )}

                                                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                                                    <div className="flex-1 max-w-[300px]">
                                                        <TurnstileWidget siteKey={turnstileSiteKey} resetKey={turnstileResetKey} onTokenChange={setTurnstileToken} />
                                                        {errors.turnstile && <p className="mt-2 text-xs text-red-500 font-medium">{errors.turnstile}</p>}
                                                    </div>
                                                    <Button
                                                        type="submit"
                                                        disabled={!isFormReady || submitting}
                                                        className="group w-full lg:w-auto h-14 rounded-xl bg-traffic-orange px-10 text-lg font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 dark:hover:bg-traffic-orange/90"
                                                    >
                                                        {submitting ? "Verzenden..." : "Solliciteer Nu"}
                                                        {!submitting && <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />}
                                                    </Button>
                                                </div>
                                            </div>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </main>
            <Footer />
        </div>
    );
}

// --- Helper Components ---

const FormInput = ({ label, icon, error, ...props }: any) => (
    <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
            {label} <span className="text-traffic-orange">*</span>
        </label>
        <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>
            <Input
                {...props}
                className={`h-12 rounded-xl border-slate-200 bg-slate-50/50 pl-11 transition-all focus:border-traffic-orange focus:ring-4 focus:ring-traffic-orange/10 dark:border-white/10 dark:bg-white/5 ${
                    error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""
                }`}
            />
        </div>
        {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{error}</p>}
    </div>
);

const FormTextarea = ({ label, error, ...props }: any) => (
    <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
            {label} <span className="text-traffic-orange">*</span>
        </label>
        <Textarea
            {...props}
            className={`min-h-[140px] rounded-xl border-slate-200 bg-slate-50/50 p-4 transition-all focus:border-traffic-orange focus:ring-4 focus:ring-traffic-orange/10 dark:border-white/10 dark:bg-white/5 ${
                error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""
            }`}
        />
        {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{error}</p>}
    </div>
);
