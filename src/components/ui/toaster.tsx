import { Toaster as Sonner } from "sonner"

export const Toaster = () => {
    return (
        <Sonner
            richColors
            closeButton
            position="bottom-right"
            offset={88}
            toastOptions={{
                style: { borderRadius: "0.75rem" },
                classNames: {
                    toast: "shadow-xl border border-border/60",
                    title: "font-bold",
                    description: "text-sm opacity-90",
                },
            }}
        />
    )
}
