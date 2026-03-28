'use client';

import { FiSearch } from 'react-icons/fi';
import Logo from '../ui/Logo';
import Link from 'next/link';
import NavOfferBer from './NavOfferBer';
import { NavList } from './navList';
import { LuShoppingCart } from 'react-icons/lu';
import { CgProfile } from 'react-icons/cg';
import { FiMenu } from 'react-icons/fi';

import Badge, { BadgeProps } from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import Modal from '../modal/Modal';
import Sideber from './Sideber';
import { useState } from 'react';

const StyledBadge = styled(Badge)<BadgeProps>(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
        padding: '0 4px',
    },
}));

const Navber = () => {
    const cartPoducts = useSelector((state: RootState) => state.cartSlice);
    const [sideberOpen, setSideberOpen] = useState<boolean>(false);

    return (
        <>
            <header className="bg-white w-full sticky top-0 border-b border-gray-200 z-50">
                {/* nav top */}
                <NavOfferBer />

                {/* nav bottom */}
                <nav className="max-w-[1500px] px-3 mx-auto py-5 flex items-center justify-between">
                    {/* nav left */}
                    <section className="w-full flex items-center gap-5">
                        {/* menu button */}
                        <button
                            onClick={() => setSideberOpen(true)}
                            className="sm:hidden block cursor-pointer"
                        >
                            <FiMenu size={24} />
                        </button>

                        {/* Logo */}
                        <Link href={'/'}>
                            <Logo />
                        </Link>

                        {/* nav items */}
                        <div className="sm:flex hidden items-center gap-4 ml-3 text-[16px] w-full">
                            {NavList.map((item, index) => (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className="text-gray-600 hover:text-black duration-200"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* nav right */}
                    <section className="flex items-center lg:gap-7 gap-1 lg:justify-between justify-end lg:w-full w-auto">
                        {/* searchber */}
                        <div className="lg:bg-[#F0F0F0] rounded-full lg:p-3 lg:px-4 p-0 lg:w-full w-auto flex items-center gap-3">
                            <FiSearch className="lg:text-zinc-400 text-black lg:text-2xl text-[20px]" />
                            <input
                                placeholder="Search for products..."
                                className="w-full h-full outline-none lg:flex hidden bg-transparent text-sm text-zinc-500"
                            />
                        </div>

                        {/* profile */}
                        <div className="flex items-center lg:gap-0 gap-1">
                            <div className="lg:hover:bg-gray-100 duration-200 cursor-pointer lg:size-10 aspect-square flex items-center justify-center rounded-full">
                                <Link href={'/cart'}>
                                    <IconButton aria-label="cart">
                                        <StyledBadge
                                            badgeContent={
                                                cartPoducts.length || 0
                                            }
                                            color="secondary"
                                        >
                                            <LuShoppingCart
                                                size={20}
                                                className="text-black"
                                            />
                                        </StyledBadge>
                                    </IconButton>
                                </Link>
                            </div>
                            <button className="hover:bg-gray-100 duration-200 cursor-pointer lg:size-10 aspect-square flex items-center justify-center rounded-full">
                                <CgProfile size={20} />
                            </button>
                        </div>
                    </section>
                </nav>
            </header>

            <Sideber open={sideberOpen} onClose={() => setSideberOpen(false)} />
        </>
    );
};

export default Navber;
