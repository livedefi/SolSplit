import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
// Export function
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
