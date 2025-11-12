import { useState, useEffect } from 'react';

export function useHomeData() {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return {
        isLoaded,
    };
}
