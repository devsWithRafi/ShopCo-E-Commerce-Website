'use client';

import { ProductType } from '@/@types/types';
import { cn } from '@/lib/utils';
import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import CustomerReviewCard from '@/components/CustomerReviewCard';
import faqsData from '@/demo-data/faqs';
import FaqsCard from '@/components/FaqsCard';

const tabData = ['product_details', 'rating_&_reviews', 'FAQs'];
const selectItems = ['latest', 'oldest', 'populer'];

const ProductDetails = ({ product }: { product: ProductType }) => {
    const [selectedTab, setSelectedTab] = useState<string>(tabData[0]);

    return (
        <section className="mt-5 w-full">
            {/* TOP TAB BER */}
            <div className="overflow-x-auto overflow-hidden min-w-full flex border-b border-gray-200">
                <div className="overflow-x-auto w-full border-gray-200">
                    <div className="flex min-w-max">
                        {tabData.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedTab(item)}
                                className={cn(
                                    'flex-shrink-0 px-4 flex items-center text-nowrap text-md justify-center duration-300 tracking-[-0.7px] capitalize cursor-pointer py-3 border-b-2 border-transparent text-gray-500 hover:text-black',
                                    selectedTab === item &&
                                        'text-black border-b-black',
                                )}
                            >
                                {item.replaceAll('_', ' ')}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* BOTTOM */}
            <div className="mt-7">
                {/* PRODUCTS DETAILS */}
                {selectedTab === 'product_details' && (
                    <div className="capitalize">
                        <h2 className="font-semibold text-xl font-integralCF">
                            Product Details:
                        </h2>
                        <p className="text-gray-500 text-md w-[90%] mt-2">
                            {product.description}
                        </p>
                        <ul className="flex flex-col gap-2 mt-5">
                            <li className="font-semibold flex items-center gap-2">
                                Brand:
                                <span className="text-gray-500 font-medium">
                                    {'N/A'}
                                </span>
                            </li>
                            <li className="font-semibold flex items-center gap-2">
                                Product Type:
                                <span className="text-gray-500 font-medium">
                                    {product.type}
                                </span>
                            </li>
                            <li className="font-semibold flex items-center gap-2">
                                Gender:
                                <span className="text-gray-500 font-medium">
                                    {product.gender}
                                </span>
                            </li>
                            <li className="font-semibold flex items-center gap-2">
                                Colors:
                                <div className="text-gray-500 flex flex-wrap items-center gap-1 font-medium">
                                    {product.colors.map((color, index) => (
                                        <span
                                            key={index}
                                            className="p-1 px-3 rounded-full text-[10px] text-white font-normal"
                                            style={{ backgroundColor: color }}
                                        >
                                            {color}
                                        </span>
                                    ))}
                                </div>
                            </li>
                            <li className="font-semibold flex items-center gap-2">
                                Available Size:
                                <p className="text-gray-500 font-medium">
                                    {product.size.join(', ')}
                                </p>
                            </li>
                        </ul>
                    </div>
                )}

                {/* PRODUCT REVIEWS */}
                {selectedTab === 'rating_&_reviews' && (
                    <>
                        {/* TOP */}
                        <div className="flex gap-5 items-center justify-between">
                            {/* left */}
                            <h2 className="font-semibold text-xl font-integralCF">
                                All Reviews{' '}
                                <span className="text-lg font-poppins font-normal text-gray-500">
                                    ({product.reviews.length})
                                </span>
                            </h2>

                            {/* right */}
                            <div className="flex items-center gap-3">
                                <button className="bg-gray-100 rounded-full min-h-10 aspect-square flex items-center justify-center">
                                    <SlidersHorizontal size={18} />
                                </button>
                                <Select>
                                    <SelectTrigger className="w-full sm:flex hidden capitalize bg-gray-100 min-h-10 border-0 px-5 rounded-full">
                                        <SelectValue
                                            placeholder={selectItems[0]}
                                            className="text-sm"
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {selectItems.map((item, index) => (
                                                <SelectItem
                                                    key={index}
                                                    value={item}
                                                    className="capitalize text-sm"
                                                >
                                                    {item}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                                <Button className="px-5 py-2 rounded-full min-h-10 text-sm font-normal">
                                    Write a Review
                                </Button>
                            </div>
                        </div>

                        {/* BOTTOM */}
                        <div className="grid sm:grid-cols-2 gap-5 w-full mt-5">
                            {/* ALL REVIEWS */}
                            {product.reviews.map((r) => (
                                <CustomerReviewCard key={r.id} review={r} />
                            ))}
                        </div>

                        {/* LOAD MORE BUTTON */}
                        <div className="mt-10 w-full flex items-center justify-center">
                            <Button
                                className="capitalize h-auto px-5 py-3 rounded-full"
                                variant={'outline'}
                            >
                                Load more reviews
                            </Button>
                        </div>
                    </>
                )}

                {/* PRODUCT FAQS */}
                {selectedTab === 'FAQs' && (
                    <div className="">
                        <h2 className="font-semibold font-integralCF text-xl">
                            Frequently Asked Questions
                        </h2>
                        <p className='mt-3 sm:text-md text-sm text-gray-500 w-[90%]'>Have questions? We’ve got you covered with clear answers to help make your shopping experience smooth and easy.</p>

                        {faqsData.map((f) => (
                            <FaqsCard key={f.id} faqs={f} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductDetails;
