import type * as React from "react"
import { toast as sonner } from "sonner"

export type ToastProps = React.ComponentProps<typeof sonner>
export type ToastActionElement = React.ReactElement

export const toast = sonner
