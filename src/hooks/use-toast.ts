"use client"

import { toast } from "@/components/ui/toast"

/**
 * Minimal toast hook backed by Sonner.
 * Usage:
 *   const { toast, success, error, info, warning } = useToast()
 *   toast("Saved!")
 *   success("Profile updated")
 *   error("Something went wrong")
 */
export function useToast() {
    // Expose common helpers if available (falls back to base toast)
    const t: any = toast

    return {
        toast,
        success: t?.success ?? ((msg: any, opts?: any) => toast(msg, opts)),
        error: t?.error ?? ((msg: any, opts?: any) => toast(msg, opts)),
        info: t?.info ?? ((msg: any, opts?: any) => toast(msg, opts)),
        warning: t?.warning ?? ((msg: any, opts?: any) => toast(msg, opts)),
        custom: t?.custom,
        dismiss: t?.dismiss,
        promise: t?.promise,
    }
}