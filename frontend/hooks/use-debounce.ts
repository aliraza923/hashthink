/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

/**
 * @param value - The value to be debounced.
 * @param delay - The delay in milliseconds for the debounce.
 * @returns The debounced value.
 */
export function useDebounce<T>(value: T, delay: number): { debouncedValue: T } {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        if (typeof value === "string" && value.trim().length === 0) {
            setDebouncedValue(value);
            return;
        }

        // Update debounced value after the specified delay
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return { debouncedValue };
}