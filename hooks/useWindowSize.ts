'use client';

import { useEffect, useState } from 'react';

const useWindowSize = (breakpoint: number): boolean => {
    const [isMobile, setIsMobile] = useState<boolean>(false);

    useEffect(() => {
        const ceckSize = () => setIsMobile(window.innerWidth <= breakpoint);
        ceckSize(); // Check size on initial render

        window.addEventListener('resize', ceckSize);
        return () => window.removeEventListener('resize', ceckSize);
    }, [breakpoint]);

    return isMobile;
};

export default useWindowSize;
