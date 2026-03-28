'use client';

import {
    allProductsColors,
    allProductsSize,
    allProductStyles,
    allProductsTypes,
} from '@/demo-data/productsData';
import Link from 'next/link';
import { MdArrowForwardIos } from 'react-icons/md';

import { LuSlidersHorizontal } from 'react-icons/lu';
import PriceSlider from './PriceSlider';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { RxCross2 } from 'react-icons/rx';

const SideFilterBer = ({ onClose }: { onClose?: () => void }) => {
    const pathName = usePathname();

    const [showPriceSlide, setShowPriceSlide] = useState(true);
    const [showColors, setShowColors] = useState(true);
    const [showSize, setShowSize] = useState(true);
    const [showDressStyle, setShowDressStyle] = useState(true);

    const [selectedColor, setSelectedColor] = useState(
        allProductsColors.slice(6, 16).map((c) => c)[0],
    );
    const [selectedSize, setSelectedSize] = useState(
        allProductsSize.map((c) => c)[0],
    );

    return (
        <div className="p-5 border border-gray-200 rounded-2xl w-full">
            <div className="flex items-center justify-between w-full">
                <h2 className="sm:text-xl text-lg font-medium">Filters</h2>
                <LuSlidersHorizontal className="text-gray-400 sm:block hidden" />
                <RxCross2
                    size={23}
                    onClick={onClose}
                    className="sm:hidden block text-gray-600 cursor-pointer"
                />
            </div>

            {/* PRODUCTS TYPES */}
            <div className="flex flex-col gap-4 mt-5 py-5 border-t border-gray-100">
                {allProductsTypes.map((type) => (
                    <Link
                        key={type}
                        href={pathName}
                        className="capitalize flex items-center sm:text-md text-sm justify-between w-full text-gray-400 hover:text-zinc-800 duration-300"
                    >
                        {type}
                        <MdArrowForwardIos />
                    </Link>
                ))}
            </div>

            {/* PRICE RANGE */}
            <div className="py-5 border-t border-gray-100">
                <div className="flex items-center justify-between">
                    <h2 className="sm:text-xl text-lg font-medium">Price</h2>
                    <MdArrowForwardIos
                        onClick={() => setShowPriceSlide((prev) => !prev)}
                        className={`transition-all duration-300 ${showPriceSlide ? '-rotate-90' : 'rotate-90'}`}
                    />
                </div>
                <div
                    className={cn(
                        'overflow-hidden max-h-0 mt-0 opacity-0 transition-all duration-300',
                        showPriceSlide && 'mt-5 max-h-auto py-2 opacity-100',
                    )}
                >
                    <PriceSlider />
                </div>
            </div>

            {/* PEODUCTS COLORS */}
            <div className="py-5 border-t border-gray-100">
                <div className="flex items-center justify-between">
                    <h2 className="sm:text-xl text-lg font-medium">Colors</h2>
                    <MdArrowForwardIos
                        onClick={() => setShowColors((prev) => !prev)}
                        className={`transition-all duration-300 ${showColors ? '-rotate-90' : 'rotate-90'}`}
                    />
                </div>
                <div
                    className={cn(
                        'overflow-hidden grid grid-cols-5 gap-3 w-full max-h-0 mt-0 opacity-0 transition-all duration-300',
                        showColors && 'mt-5 max-h-auto py-2 opacity-100',
                    )}
                >
                    {allProductsColors.slice(6, 16).map((c) => (
                        <div
                            key={c}
                            onClick={() => setSelectedColor(c)}
                            className="sm:w-full w-10 aspect-square rounded-full flex items-center justify-center"
                            style={{ backgroundColor: c }}
                        >
                            {selectedColor === c && (
                                <Check className="text-white" size={20} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* PRODUCTS SIZE */}
            <div className="py-5 border-t border-gray-100">
                <div className="flex items-center justify-between">
                    <h2 className="sm:text-xl text-lg font-medium">Size</h2>
                    <MdArrowForwardIos
                        onClick={() => setShowSize((prev) => !prev)}
                        className={`transition-all duration-300 ${showSize ? '-rotate-90' : 'rotate-90'}`}
                    />
                </div>
                <div
                    className={cn(
                        'overflow-hidden flex sm:gap-5 gap-2 flex-wrap max-h-0 mt-0 opacity-0 transition-all duration-300',
                        showSize && 'mt-5 max-h-auto py-2 opacity-100',
                    )}
                >
                    {allProductsSize.map((s) => (
                        <Button
                            key={s}
                            onClick={() => setSelectedSize(s)}
                            className={cn(
                                'sm:p-5 p-4 rounded-full bg-[#F0F0F0] text-gray-500',
                                selectedSize === s && 'bg-primary text-white',
                            )}
                        >
                            {s.toUpperCase()}
                        </Button>
                    ))}
                </div>
            </div>

            {/* DRESS STYLE */}
            <div className="py-5 border-t border-gray-100">
                <div className="flex items-center justify-between">
                    <h2 className="sm:text-xl text-lg font-medium">
                        Dress Style
                    </h2>
                    <MdArrowForwardIos
                        onClick={() => setShowDressStyle((prev) => !prev)}
                        className={`transition-all duration-300 ${showDressStyle ? '-rotate-90' : 'rotate-90'}`}
                    />
                </div>
                <div
                    className={cn(
                        'overflow-hidden flex gap-5 flex-wrap max-h-0 mt-0 opacity-0 transition-all duration-300',
                        showDressStyle && 'mt-5 max-h-auto py-2 opacity-100',
                    )}
                >
                    {allProductStyles.map((style) => (
                        <Link
                            key={style}
                            href={pathName}
                            className="capitalize flex items-center justify-between w-full sm:text-md text-sm text-gray-400 hover:text-zinc-800 duration-300"
                        >
                            {style}
                            <MdArrowForwardIos />
                        </Link>
                    ))}
                </div>
            </div>

            {/* apply filter */}
            <Button className="w-full mt-5 rounded-full p-6">
                Apply Filter
            </Button>
        </div>
    );
};

export default SideFilterBer;
