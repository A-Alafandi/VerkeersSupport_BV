import { useMemo, useRef, useState, type FormEvent } from "react";
import type React from "react";
import {
    AlertCircle,
    Building2,
    Mail,
    MapPin,
    Phone,
    Send,
    UserRound,
    CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";

// --- Constants & Helpers (Maintained for logic) ---
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const EMAIL_PATTERN = "^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$";
const PHONE_PATTERN = "^(\\+|00)?[0-9][0-9\\s()\\-]{7,16}[0-9]$";
const REQUESTER_TYPES = ["Particulier", "Bedrijf"] as const;
type RequesterType = (typeof REQUESTER_TYPES)[number];

const formatSubmissionOrigin = () => {
    if (typeof window === "undefined") return "Website";

    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
        return "Lokale testomgeving";
    }

    return window.location.origin.replace(/^https?:\/\//, "");
};

const formatSubmissionDate = () =>
    new Intl.DateTimeFormat("nl-NL", {
        dateStyle: "full",
        timeStyle: "short",
    }).format(new Date());

const buildLeadSummary = (values: {
    requesterType: RequesterType;
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
}) => {
    const lines = [
        "Nieuwe contactaanvraag via de website",
        "",
        "Er is een nieuwe aanvraag binnengekomen via het contactformulier.",
        "",
        "Gegevens aanvrager",
        `- Type aanvrager: ${values.requesterType}`,
        `- Naam: ${values.name}`,
        ...(values.requesterType === "Bedrijf" && values.company ? [`- Bedrijfsnaam: ${values.company}`] : []),
        `- E-mailadres: ${values.email}`,
        `- Telefoonnummer: ${values.phone}`,
        "",
        "Bericht",
        values.message,
        "",
        "Technische gegevens",
        `- Verzonden vanaf: ${formatSubmissionOrigin()}`,
        `- Datum/tijd: ${formatSubmissionDate()}`,
        "",
        "Actie",
        "Beantwoord deze e-mail rechtstreeks of neem telefonisch contact op met de aanvrager.",
    ];

    return lines.join("\n");
};

const ContactForm = () => {
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
    const formRef = useRef<HTMLFormElement>(null);

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    const [formValues, setFormValues] = useState({
        requesterType: "" as RequesterType | "",
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        botcheck: "",
    });

    const isFormReady = useMemo(
        () =>
            REQUESTER_TYPES.includes(formValues.requesterType as RequesterType) &&
            formValues.name.trim().length >= 2 &&
            new RegExp(EMAIL_PATTERN).test(formValues.email.trim()) &&
            new RegExp(PHONE_PATTERN).test(formValues.phone.trim()) &&
            (formValues.requesterType !== "Bedrijf" || formValues.company.trim().length >= 2) &&
            formValues.message.trim().length >= 16 &&
            formValues.botcheck.trim() === "",
        [formValues]
    );

    const resetForm = () => {
        setFormValues({
            requesterType: "" as RequesterType | "",
            name: "",
            email: "",
            phone: "",
            company: "",
            message: "",
            botcheck: "",
        });
        setErrorMessage("");
        setStatusMessage("");
        formRef.current?.reset();
    };

    const onFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormValues((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "requesterType" && value !== "Bedrijf" ? { company: "" } : {}),
        }));
        if (errorMessage) setErrorMessage("");
        if (statusMessage) setStatusMessage("");
    };

    const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!accessKey) {
            setErrorMessage("Het contactformulier is tijdelijk niet beschikbaar. Probeer het later opnieuw of neem telefonisch contact op.");
            return;
        }

        if (!event.currentTarget.reportValidity()) return;
        if (!isFormReady) {
            setErrorMessage("Vul eerst alle verplichte velden correct in.");
            return;
        }

        setSubmitting(true);
        setErrorMessage("");
        setStatusMessage("Uw aanvraag wordt verstuurd. Een ogenblik geduld.");

        try {
            const trimmedValues = {
                requesterType: formValues.requesterType as RequesterType,
                name: formValues.name.trim(),
                email: formValues.email.trim(),
                phone: formValues.phone.trim(),
                company: formValues.company.trim(),
                message: formValues.message.trim(),
            };

            const payload = {
                access_key: accessKey,
                subject: "Nieuwe contactaanvraag | Verkeers Support B.V.",
                from_name: "Website lead | Verkeers Support B.V.",
                replyto: trimmedValues.email,
                "Type aanvrager": trimmedValues.requesterType,
                Naam: trimmedValues.name,
                "E-mailadres": trimmedValues.email,
                Telefoonnummer: trimmedValues.phone,
                Bericht: trimmedValues.message,
                "Samenvatting aanvraag": buildLeadSummary(trimmedValues),
                "Verzonden vanaf": formatSubmissionOrigin(),
                "Datum/tijd": formatSubmissionDate(),
                botcheck: formValues.botcheck,
                ...(trimmedValues.requesterType === "Bedrijf" && trimmedValues.company
                    ? { Bedrijfsnaam: trimmedValues.company }
                    : {}),
            };

            const response = await fetch(WEB3FORMS_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = (await response.json()) as { success?: boolean; message?: string };

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Het formulier kon niet worden verstuurd.");
            }

            setSubmitted(true);
            resetForm();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Er is iets misgegaan. Probeer het opnieuw.";
            setErrorMessage(message);
            setStatusMessage("");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section id="contact" className="relative overflow-hidden bg-slate-50 py-24 dark:bg-[#0a0a0a]">
            {/* Subtle Background Decorative Elements */}
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-traffic-orange/5 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />

            <div className="container relative z-10 mx-auto px-4">
                <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-traffic-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-traffic-orange">
            Contact & Offerte
          </span>
                    <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                        Laten we <span className="text-traffic-orange">kennismaken</span>
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        Hulp nodig bij verkeersbegeleiding? Ons team staat klaar voor snelle en professionele ondersteuning.
                    </p>
                </div>

                <Card className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-none bg-white/80 shadow-2xl backdrop-blur-xl dark:bg-white/5">
                    <CardContent className="p-0">
                        <div className="flex flex-col lg:flex-row">

                            {/* Left Column: Info Pane */}
                            <div className="relative w-full bg-traffic-dark/95 p-8 text-white lg:w-[40%] lg:p-12">
                                <div className="relative z-10">
                                    <h3 className="text-2xl text-white font-bold">Contactinformatie</h3>
                                    <p className="mt-4 text-slate-400">
                                        Direct antwoord nodig? Bel ons of stuur een bericht via WhatsApp.
                                    </p>

                                    <div className="mt-10 space-y-6">
                                        <ContactDetail
                                            icon={<Phone className="h-5 w-5" />}
                                            title="Telefoon"
                                            value="+31 6 17038632"
                                            href="tel:+31617038632"
                                        />
                                        <ContactDetail
                                            icon={<Mail className="h-5 w-5" />}
                                            title="E-mail"
                                            value="info@verkeersupport.nl"
                                            href="mailto:info@verkeersupport.nl"
                                        />
                                        <ContactDetail
                                            icon={<MapPin className="h-5 w-5" />}
                                            title="Locatie"
                                            value="Landelijk inzetbaar (NL)"
                                        />
                                    </div>

                                    <div className="mt-12 rounded-2xl bg-white/5 p-6 border border-white/10 backdrop-blur-sm">
                                        <div className="flex items-center gap-3 text-traffic-orange">
                                            <CheckCircle2 className="h-5 w-5" />
                                            <span className="font-bold">Binnen 24 uur reactie</span>
                                        </div>
                                        <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                                            Onze planners analyseren uw aanvraag direct voor een passend voorstel op maat.
                                        </p>
                                    </div>
                                </div>
                                {/* Decorative Pattern Overlay */}
                                <div className="absolute inset-0 z-0 opacity-20 [mask-image:linear-gradient(to_bottom,white,transparent)]"
                                     style={{ backgroundImage: 'radial-gradient(#ff6b00 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
                            </div>

                            {/* Right Column: Form Pane */}
                            <div className="w-full p-8 lg:w-[60%] lg:p-12">
                                {submitted ? (
                                    <div className="flex h-full flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30">
                                            <CheckCircle2 className="h-10 w-10" />
                                        </div>
                                        <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">Bericht Verzonden!</h3>
                                        <p className="mt-2 text-slate-600 dark:text-slate-400">Uw aanvraag is succesvol verstuurd. Wij nemen zo snel mogelijk contact met u op.</p>
                                        <Button
                                            variant="outline"
                                            onClick={() => setSubmitted(false)}
                                            className="mt-8 rounded-xl border-traffic-orange text-traffic-orange hover:bg-traffic-orange hover:text-white"
                                        >
                                            Nieuw bericht
                                        </Button>
                                    </div>
                                ) : (
                                    <form ref={formRef} onSubmit={onSubmit} className="space-y-6" autoComplete="on">
                                        <input
                                            type="checkbox"
                                            name="botcheck"
                                            className="hidden"
                                            tabIndex={-1}
                                            autoComplete="off"
                                            checked={formValues.botcheck === "true"}
                                            onChange={(event) =>
                                                setFormValues((current) => ({
                                                    ...current,
                                                    botcheck: event.target.checked ? "true" : "",
                                                }))
                                            }
                                        />

                                        <div className="space-y-4">
                                            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Ik ben een...</p>
                                            <div className="grid grid-cols-2 gap-4">
                                                {REQUESTER_TYPES.map((type) => (
                                                    <label
                                                        key={type}
                                                        className={`flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 py-4 transition-all ${
                                                            formValues.requesterType === type
                                                                ? "border-traffic-orange bg-traffic-orange/5 text-traffic-orange ring-4 ring-traffic-orange/10"
                                                                : "border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200 dark:border-white/5 dark:bg-white/5"
                                                        }`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="requesterType"
                                                            value={type}
                                                            checked={formValues.requesterType === type}
                                                            onChange={onFieldChange}
                                                            className="sr-only"
                                                            required
                                                        />
                                                        {type === "Bedrijf" ? <Building2 size={18} /> : <UserRound size={18} />}
                                                        <span className="font-bold">{type}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            {formValues.requesterType === "Bedrijf" && (
                                                <div className="md:col-span-2 animate-in fade-in slide-in-from-top-2">
                                                    <FormInput label="Bedrijfsnaam" name="company" value={formValues.company} onChange={onFieldChange} placeholder="BV Naam" required />
                                                </div>
                                            )}
                                            <FormInput label="Naam" name="name" value={formValues.name} onChange={onFieldChange} placeholder="Uw naam" minLength={2} required />
                                            <FormInput label="Telefoonnummer" name="phone" type="tel" value={formValues.phone} onChange={onFieldChange} placeholder="06 12345678" pattern={PHONE_PATTERN} minLength={8} required />
                                            <div className="md:col-span-2">
                                                <FormInput label="E-mailadres" name="email" type="email" value={formValues.email} onChange={onFieldChange} placeholder="naam@voorbeeld.nl" pattern={EMAIL_PATTERN} required />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-sm font-bold text-slate-700 dark:text-slate-300">Bericht</label>
                                            <Textarea
                                                id="message"
                                                name="message"
                                                value={formValues.message}
                                                onChange={onFieldChange}
                                                placeholder="Vertel ons over uw project of vraag..."
                                                className="min-h-[150px] rounded-xl border-slate-200 bg-slate-50/50 focus:border-traffic-orange focus:ring-traffic-orange dark:border-white/10 dark:bg-white/5"
                                                minLength={16}
                                                required
                                            />
                                        </div>

                                        {errorMessage && (
                                            <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-700 dark:text-red-300">
                                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                                <p className="mb-0">{errorMessage}</p>
                                            </div>
                                        )}

                                        {statusMessage && !errorMessage && (
                                            <div className="rounded-xl border border-traffic-orange/20 bg-traffic-orange/5 px-4 py-3 text-sm text-slate-700 dark:text-slate-200">
                                                <p className="mb-0">{statusMessage}</p>
                                            </div>
                                        )}

                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Velden met een <span className="text-traffic-orange">*</span> zijn verplicht. Met versturen gaat u akkoord met ons{" "}
                                            <Link to="/privacybeleid" className="font-medium text-traffic-orange hover:text-traffic-orange/90">
                                                privacybeleid
                                            </Link>.
                                        </p>

                                        <Button
                                            type="submit"
                                            disabled={submitting}
                                            className="group h-14 w-full rounded-xl bg-traffic-orange text-lg font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                        >
                                            {submitting ? "Verzenden..." : "Aanvraag Versturen"}
                                            <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                        </Button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
};

// --- Sub-components for cleaner code ---

const ContactDetail = ({ icon, title, value, href }: { icon: React.ReactNode; title: string; value: string; href?: string }) => {
    const content = (
        <div className="group flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-traffic-orange/10 text-traffic-orange transition-colors group-hover:bg-traffic-orange group-hover:text-white">
                {icon}
            </div>
            <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</p>
                <p className="text-lg font-medium text-white">{value}</p>
            </div>
        </div>
    );
    return href ? <a href={href} className="block transition-opacity hover:opacity-80">{content}</a> : content;
};

const FormInput = ({ label, name, required = false, ...props }: any) => (
    <div className="space-y-2">
        <label htmlFor={name} className="text-sm font-bold text-slate-700 dark:text-slate-300">
            {label} {required && <span className="text-traffic-orange">*</span>}
        </label>
        <Input
            id={name}
            name={name}
            {...props}
            className="h-12 rounded-xl border-slate-200 bg-slate-50/50 transition-all focus:border-traffic-orange focus:ring-4 focus:ring-traffic-orange/10 dark:border-white/10 dark:bg-white/5"
        />
    </div>
);

export default ContactForm;
