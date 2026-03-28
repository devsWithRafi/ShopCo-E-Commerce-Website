import Logo from '../ui/Logo';
import { footerData } from './footerData';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { FaSquareXTwitter } from 'react-icons/fa6';
import { FaFacebook } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';
import Image from 'next/image';
import { paymentLogos } from '@/demo-data/pymentsLogos';
import SubscribeNewsletter from './SubscribeNewsletter';

const socials = [
    { icon: FaSquareXTwitter, link: 'https://x.com' },
    { icon: FaFacebook, link: 'https://facebook.com' },
    { icon: FaInstagram, link: 'https://instagram.com' },
    { icon: FaGithub, link: 'https://github.com' },
];

const Footer = () => {
    const currentDate = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#F0F0F0] relative p-5 py-10 mt-15">
            {/* Subscribe to Newsletter */}
            <div className="flex md:flex-row flex-col md:items-center items-start max-w-[1500px] mx-auto justify-between gap-5 bg-primary sm:p-10 p-5 rounded-2xl">
                <SubscribeNewsletter />
            </div>

            {/* FOOTER TOP */}
            <div className="max-w-[1500px] py-5 mt-10 w-full mx-auto grid lg:grid-cols-5 md:grid-cols-4 grid-cols-2 gap-5">
                {/* FOOTER LEFT */}
                <div className="flex flex-col gap-5 sm:col-span-1 col-span-2">
                    {/* Logo */}
                    <Link href={'/'}>
                        <Logo />
                    </Link>
                    <p className="text-gray-500 sm:text-sm text-xs">
                        We have clothes that suits your style and which you’re
                        proud to wear. From women to men.
                    </p>
                    {/* social links */}
                    <div className="flex items-center gap-3">
                        {socials.map((item, index) => (
                            <Link
                                key={index}
                                href={item.link}
                                className="bg-white hover:bg-black group shadow-md rounded-full p-2 transition-all duration-300"
                            >
                                <item.icon
                                    size={15}
                                    className="group-hover:text-white transition-all duration-300"
                                />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* FOOTER RIGHT */}
                {Object.entries(footerData).map(([key, value]) => (
                    <div
                        key={key}
                        className="flex flex-col sm:gap-5 gap-3 sm:mt-0 mt-5"
                    >
                        {value.map((item, index) => (
                            <Link
                                key={index}
                                href={item.path}
                                className={cn(
                                    'text-gray-500 sm:text-sm text-xs hover:text-black transition-all duration-300',
                                    index === 0 &&
                                        'text-black font-medium sm:text-xl text-sm pointer-events-none',
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                ))}
            </div>

            {/* FOOTER BOTTOM */}
            <div className="max-w-[1500px] py-5 border-t border-gray-200 w-full mx-auto flex md:flex-row flex-col items-center justify-between gap-5">
                {/* left */}
                <p className="sm:text-sm text-xs text-gray-500 md:text-left text-center">
                    Shop.co © 2000-{currentDate}, All Rights Reserved
                </p>

                {/* right */}
                <div className="flex items-center flex-wrap">
                    {paymentLogos.map((l, index) => (
                        <Image
                            src={l}
                            key={index}
                            alt=""
                            width={200}
                            height={70}
                            className="w-auto h-auto hover:scale-110 sm:scale-100 scale-80 transition-all duration-300 cursor-pointer"
                        />
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
