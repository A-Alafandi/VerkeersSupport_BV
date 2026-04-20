"use client"

import { Toaster as Sonner } from "sonner"

export const Toaster = () => {
    return (
        <Sonner
            richColors
            closeButton
            toastOptions={{
                style: { borderRadius: "0.5rem" },
            }}
        />
    )
}
