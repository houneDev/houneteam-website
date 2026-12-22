import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// One easing curve for all motion
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
}
