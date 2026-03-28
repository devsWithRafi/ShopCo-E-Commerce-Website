"use client"
import BreadCrums from '@/components/BreadCrums';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import SideFilterBer from './_components/SideFilterBer';
import { allProducts } from '@/demo-data/productsData';
import ProductCard from '@/components/product/ProductCard';
import { LuSlidersHorizontal } from 'react-icons/lu';
import { useState } from 'react';
import Modal from '@/components/modal/Modal';
import { cn } from '@/lib/utils';

const SortBy = ['most_populer', 'top_selling', 'new_arrivals', 'trending'];

const ProductsPage = () => {
    const [filterMobileBerOpen, setFilterMobileBerOpen] = useState<boolean>(false)
    const onFilterMobileBerClose = () => setFilterMobileBerOpen(false)

    return (
        <section className="max-w-[1500px] mx-auto p-5">
            <BreadCrums className="sm:py-5 capitalize" />
            <div className="flex mt-5 w-full justify-between gap-5">
                {/* Left side filter ber */}
                <div className="min-w-80 md:block hidden h-auto max-w-80">
                    <SideFilterBer />
                </div>
                {/* Right side products ber */}
                <div className="w-full">
                    {/* top */}
                    <div className="flex items-center justify-between sm:gap-0 gap-2 w-full">
                        <h2 className="font-medium sm:text-2xl text-lg">
                            Casual
                        </h2>
                        <div className="flex items-center gap-2 sm:text-sm text-xs">
                            <span className="text-gray-500">
                                Showing 1-10 of 100 Products
                            </span>
                            <div className="md:flex hidden items-center gap-1">
                                <span className="text-gray-500">Sort by:</span>
                                <Select>
                                    <SelectTrigger className="border-0 capitalize font-medium">
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {SortBy.map((s) => (
                                                <SelectItem
                                                    value={s}
                                                    key={s}
                                                    className="capitalize"
                                                >
                                                    {s.replaceAll('_', ' ')}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        {/* filter button for small device */}
                        <button onClick={() => setFilterMobileBerOpen(prev => !prev)}
                        className="rounded-full bg-gray-100 p-2 shadow-sm md:hidden block">
                            <LuSlidersHorizontal size={15} />
                        </button>
                        {/* filter ber mobile modal */}
                        <Modal open={filterMobileBerOpen} onClose={onFilterMobileBerClose}>
                            <div className={cn('bg-white w-full overflow-hidden overflow-y-auto h-[90vh] rounded-[20px_20px_0px_0px] absolute bottom-0')}>
                                <SideFilterBer onClose={onFilterMobileBerClose}/>
                            </div>
                        </Modal>
                    </div>

                    {/* middle */}
                    <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-5 gap-2 py-5">
                        {allProducts.slice(0).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* bottom */}
                    <div className="w-full py-5 border-t border-gray-200 mt-5">
                        <Pagination className="w-full">
                            <PaginationContent className="w-full justify-between">
                                <PaginationItem>
                                    <PaginationPrevious
                                        href="#"
                                        className="border border-gray-200 p-5"
                                    />
                                </PaginationItem>

                                <div className="flex items-center">
                                    <PaginationItem>
                                        <PaginationLink href="#" isActive>
                                            1
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#">
                                            2
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink href="#">
                                            3
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationEllipsis />
                                    </PaginationItem>
                                </div>

                                <PaginationItem>
                                    <PaginationNext
                                        href="#"
                                        className="border border-gray-200 p-5"
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductsPage;