'use client';

import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect } from 'react';

interface iProps {
    number: number;
}
const AnimateNumber = ({ number }: iProps) => {
    const count = useMotionValue(0);
    const rounded = useTransform(() => Math.round(count.get()));

    useEffect(() => {
        const controls = animate(count, number, { duration: 2 });
        return () => controls.stop();
    }, []);

    return (
        <h3>
            <motion.span>{rounded}</motion.span>
            <span>+</span>
        </h3>
    );
};

export default AnimateNumber;
