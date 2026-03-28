import Logo from '@/assets/logo/SHOP.CO.png';
import Image from 'next/image';
import { NavList } from './navList';
import Link from 'next/link';
import { RxCross2 } from 'react-icons/rx';
import { cn } from '@/lib/utils';

interface iProps {
    open: boolean;
    onClose: () => void;
}

const Sideber = ({ onClose, open }: iProps) => {
      
    return (
        <aside className={cn("w-85 bg-white fixed top-0 left-0 z-50 duration-300 ease-in-out p-5 max-[450px]:w-full max-[450px]:rounded-r-none shadow-md rounded-r-2xl h-screen backdrop-blur-2xl",
            open ? 'translate-x-0' : '-translate-x-full'
        )}>
            {/* TOP */}
            <div className="flex items-center justify-between gap-5 pb-3 border-b border-gray-200">
                <Image
                    src={Logo}
                    alt=""
                    width={100}
                    height={20}
                    className="w-30 h-auto"
                />
                <button
                    onClick={onClose}
                    className="text-gray-600 cursor-pointer hover:-rotate-90 duration-300 hover:text-black"
                >
                    <RxCross2 size={25} />
                </button>
            </div>

            {/* BOTTOM NAV ITEMS */}
            <div className="mt-5 flex flex-col gap-5 uppercase">
                {NavList.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className="font-medium text-lg text-gray-500 hover:text-black duration-300"
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
        </aside>
    );
};

export default Sideber;
