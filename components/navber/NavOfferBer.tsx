'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RxCross2 } from 'react-icons/rx';

const NavOfferBer = () => {
    const [closeOffer, setCloseOffer] = useState(false);
    if (closeOffer) return null;

    return (
        <section className='w-full bg-black p-3'>
            <div className="flex max-w-[1500px] mx-auto relative items-center gap-2 justify-center">
                <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-gray-200 font-normal sm:text-sm text-xs">
                        Sign up and get 20% off to your first order.
                    </p>
                    <Link
                        href={'/'}
                        className="font-normal sm:text-sm text-xs underline underline-offset-3 text-white"
                    >
                        Sign Up Now
                    </Link>
                </div>

                {/* close button */}
                <button
                    onClick={() => setCloseOffer((prev) => !prev)}
                    className="text-gray-100 sm:flex hidden hover:text-white hover:scale-110 absolute right-0"
                >
                    <RxCross2 size={20} />
                </button>
            </div>
        </section>
    );
};

export default NavOfferBer;
