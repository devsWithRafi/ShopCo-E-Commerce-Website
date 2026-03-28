'use client';

import { FaqsType } from '@/@types/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { MdArrowForwardIos } from 'react-icons/md';
import { ImQuestion } from 'react-icons/im';

interface iProps {
    faqs: FaqsType;
    className?: string;
}

const FaqsCard = ({ faqs, className }: iProps) => {
    const [selected, setSelected] = useState<boolean>(false);

    return (
        <div
            onClick={() => setSelected((prev) => !prev)}
            className={cn(
                'cursor-pointer flex flex-col p-5 bg-white rounded-2xl shadow-sm mt-5',
                className,
            )}
        >
            <div className="flex items-center justify-between">
                <span className='flex items-center gap-2'>
                    <ImQuestion className='sm:text-[17px] text-sm'/>
                    <h2 className="font-semibold sm:text-lg text-md w-[90%]">{faqs.question}</h2>
                </span>
                <MdArrowForwardIos
                    className={cn(
                        'text-gray-500 duration-300 transition-all sm:text-lg text-md',
                        selected ? '-rotate-90' : 'rotate-90',
                    )}
                />
            </div>
            <div
                className={cn(
                    'max-h-0 overflow-hidden duration-300 opacity-0 transition-all',
                    selected && 'opacity-100 max-h-20 mt-3',
                )}
            >
                <p className="font-normal sm:text-sm text-xs w-[90%] text-gray-500">
                    {faqs.answer}
                </p>
            </div>
        </div>
    );
};

export default FaqsCard;
