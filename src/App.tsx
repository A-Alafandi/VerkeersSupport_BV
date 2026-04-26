import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

import Index from "@/pages/Index";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import ScrollManager from "@/components/ScrollManager";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Toaster } from "@/components/ui/toaster";

// Your files live under src/components (per your error path), so lazy import from there:
const JobApplication = lazy(() => import("@/components/JobApplication"));
const Course = lazy(() => import("@/components/Course")); // Opleiding page

export function App() {
    return (
        <>
            <ScrollManager />
            <WhatsAppButton />
            <Toaster />
            <Routes>
                <Route
                    path="/"
                    element={<Index />}
                />

                <Route
                    path="/vacatures"
                    element={
                        <Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a]" />}>
                            <JobApplication />
                        </Suspense>
                    }
                />

                <Route
                    path="/opleiding"
                    element={
                        <Suspense fallback={<div className="min-h-screen bg-background" />}>
                            <Course />
                        </Suspense>
                    }
                />

                <Route
                    path="/privacybeleid"
                    element={<PrivacyPolicy />}
                />

                {/* Section aliases */}
                <Route path="/diensten" element={<Navigate to="/#diensten" replace />} />
                <Route path="/over-ons" element={<Navigate to="/#over-ons" replace />} />
                <Route path="/contact" element={<Navigate to="/#contact" replace />} />

                {/* Catch-all: redirect home (no NotFound component needed) */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
}
