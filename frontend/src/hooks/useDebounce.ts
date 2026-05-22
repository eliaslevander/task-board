import { useState, useEffect } from "react";

export function useDebounce(value: { field: string, value: string }, delay: number) {
    const [val, setVal] = useState(value)
    useEffect(() => {
        const timer = setTimeout(() => setVal(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return val
}