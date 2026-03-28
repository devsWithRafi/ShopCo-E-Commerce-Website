import Image from 'next/image';
import logo from '@/assets/logo/SHOP.CO.png';

const Logo = ({ ...props }) => {
    return (
        <Image
            src={logo}
            alt="SHOP.CO Logo"
            width={160}
            height={22}
            className="pointer-events-none select-none sm:w-[160px] sm:h-[22px] w-[120px] h-[18px]"
            {...props}
        />
    );
};

export default Logo;
