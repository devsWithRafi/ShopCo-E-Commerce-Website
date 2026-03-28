'use client';

import * as React from 'react';
import { Field, FieldDescription } from '@/components/ui/field';
import { Slider } from '@/components/ui/slider';

const PriceSlider = () => {
    const [value, setValue] = React.useState([50, 500]);

    return (
        <Field className="w-full max-w-xs">
            <FieldDescription>
                Set your budget range ($
                <span className="font-medium tabular-nums">
                    {value[0]}
                </span> -{' '}
                <span className="font-medium tabular-nums">{value[1]}</span>).
            </FieldDescription>
            <Slider
                value={value}
                onValueChange={(value) => setValue(value as [number, number])}
                max={1000}
                min={0}
                step={10}
                className="mt-2 w-full"
                aria-label="Price Range"
            />
        </Field>
    );
};

export default PriceSlider;
