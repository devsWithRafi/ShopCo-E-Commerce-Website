'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import AnimateNumber from '@/components/AnimateNumber';
import { heroAchievementsData, heroBottomLogos } from '@/demo-data/heroStates';
import { cn } from '@/lib/utils';
import heroBennerImage from '@/assets/hero-page/benner-png.svg';
import SectionTitle from '@/components/SectionTitle';
import {
    newArrivalsProducts,
    topSellingProducts,
} from '@/demo-data/productsData';
import ProductCard from '@/components/product/ProductCard';
import { categoryImages } from '@/demo-data/categoryImages';
import { customersReviews } from '@/demo-data/customersReviews';
import CustomerReviewCard from '@/components/CustomerReviewCard';

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const HomePage = () => {
    const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: false }));

    return (
        <div className="w-full mx-auto">
            {/* HERO SECTION */}
            <section className="bg-[#F3F0F1] w-full">
                {/* hero section top */}
                <div className="w-full relative flex md:flex-row flex-col gap-5 items-center max-w-[1500px] mx-auto px-5 bg-no-repeat bg-cover bg-center">
                    {/* hero left */}
                    <div className="md:w-1/2 w-full sm:mt-0 mt-10">
                        <h2 className="font-integralCF lg:text-[65px] sm:text-[40px] text-[33px] lg:leading-17 sm:leading-10 leading-8">
                            FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
                        </h2>
                        <p className="lg:text-sm text-xs text-gray-500 sm:mt-6 mt-3 w-[90%]">
                            Browse through our diverse range of meticulously
                            crafted garments, designed to bring out your
                            individuality and cater to your sense of style.
                        </p>
                        <Button className="mt-5 lg:w-55 sm:w-45 w-full lg:h-14 sm:h-12 h-10 rounded-full lg:text-lg text-sm cursor-pointer">
                            Shop Now
                        </Button>

                        <div className="grid sm:grid-cols-3 grid-cols-2 sm:mt-15 mt-5 sm:gap-5">
                            {heroAchievementsData.map((item, index) => (
                                <div
                                    key={index}
                                    className={cn(
                                        'p-2 lg:px-7 px-5 font-semibold lg:text-4xl sm:text-2xl text-[24px] border-l border-gray-200',
                                        index === 0 && 'border-none sm:pl-0',
                                        index ===
                                            heroAchievementsData.length - 1 &&
                                            'sm:border-l border-l-0',
                                    )}
                                >
                                    <AnimateNumber number={item.value} />
                                    <p className="text-left font-normal lg:text-sm sm:text-xs text-[12px] text-gray-400">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* hero right */}
                    <div className="min-w-1/2 md:w-1/2 w-full sm:mt-0 -mt-5">
                        <Image
                            src={heroBennerImage}
                            alt=""
                            width={500}
                            height={700}
                            className="w-full h-full -mt-10 select-none pointer-events-none"
                        />
                    </div>
                </div>
                {/* hero section bottom */}
                <div className="bg-black sm:p-10 py-5 px-0 w-full">
                    <div className="flex flex-wrap items-center sm:justify-between justify-center  sm:gap-5 max-w-[1500px] mx-auto">
                        {heroBottomLogos.map((img, index) => (
                            <Image
                                key={index}
                                src={img.image}
                                alt={img.alt}
                                width={100}
                                height={30}
                                className="w-auto h-auto lg:scale-100 sm:scale-75 scale-65"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* NEW ARRIVALS SECTION */}
            <section className="max-w-[1500px] py-5 mx-auto min-h-screen p-5 flex flex-col items-center gap-10">
                <SectionTitle className="mt-10">New Arrivals</SectionTitle>
                {/* products grid */}
                <div className="w-full grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 sm:gap-5 gap-2 sm:mt-10 mt-3">
                    {newArrivalsProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <Button
                    variant={'outline'}
                    className="rounded-full px-20 py-5 mt-5"
                >
                    View All
                </Button>
            </section>

            {/* TOP SELLING SECTION */}
            <section className="max-w-[1500px] py-5 border-t border-gray-200 mx-auto min-h-screen p-5 flex flex-col items-center gap-10">
                <SectionTitle className="mt-10">Top Sellingn</SectionTitle>

                {/* products grid */}
                <div className="w-full grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 sm:gap-5 gap-2 sm:mt-10 mt-3">
                    {topSellingProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <Button
                    variant={'outline'}
                    className="rounded-full px-20 py-5 mt-5"
                >
                    View All
                </Button>
            </section>

            {/* BROWSE BY DRESS STYLE SECTION */}
            <section className="max-w-[1500px] w-[95%] bg-[#F0F0F0] rounded-4xl mx-auto min-h-screen p-5 flex flex-col items-center gap-10">
                <SectionTitle className="sm:mt-10 mt-5">
                    Browse by dress style
                </SectionTitle>

                <div className="grid sm:grid-cols-3 gap-5 sm:mt-5 md:p-10 sm:p-5 p-0">
                    {categoryImages.map((item, index) => (
                        <div
                            key={index}
                            className={cn(
                                'rounded-2xl bg-white group w-full sm:h-auto h-[180px] relative overflow-hidden shadow-sm',
                                (index === 1 || index === 2) && 'sm:col-span-2',
                            )}
                        >
                            <h2 className="absolute z-2 top-5 left-5 font-medium capitalize sm:text-3xl text-lg">
                                {item.title}
                            </h2>
                            <Image
                                src={item.image}
                                alt=""
                                width={500}
                                height={1000}
                                className="w-full h-full group-hover:scale-110 transition-all duration-300 pointer-events-none select-auto"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* CUSTOMERS RATINGS */}
            <section className="max-w-[1500px] mx-auto p-5 py-10 flex flex-col gap-10">
                {/* customers ratting cards */}
                <SectionTitle className="sm:mt-10 mt-5 text-left">
                    <span>Our happy customers</span>
                </SectionTitle>

                <Carousel
                    plugins={[plugin.current]}
                    className="w-full"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                >
                    <CarouselContent className="w-full px-5">
                        {customersReviews.map((review, index) => (
                            <CarouselItem
                                key={index}
                                className="sm:min-w-100 sm:max-w-100 min-w-80 max-w-80 p-2"
                            >
                                <CustomerReviewCard
                                    key={index}
                                    review={review}
                                    className="w-full h-full shadow-sm cursor-grab select-none"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </section>
        </div>
    );
};

export default HomePage;
