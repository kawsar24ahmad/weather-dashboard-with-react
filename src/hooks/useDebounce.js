import { useEffect, useRef } from "react"


const useDebounce = (callback, delay) => {
    const timeoutRefId = useRef(null);

    useEffect(() => {
        // cleanup
        return () => {
            if (timeoutRefId.current) {
                clearTimeout(timeoutRefId.current);
            }
        }
    }, [])

    const debouncedCallback = (...args) => {
        if (timeoutRefId.current) {
            clearTimeout(timeoutRefId.current);
        }

        setTimeout(() => {
            timeoutRefId.current = callback(...args);
        }, delay);
    }

    return debouncedCallback;
}

export default useDebounce;