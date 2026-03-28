import loadingLogo from '@/assets/loadingLogo.svg';
import Image from 'next/image';

const Loader = () => {
    return (
        <div className="bg-white shadow-sm rounded-full p-3">
            <Image
                src={loadingLogo}
                width={100}
                height={100}
                className="size-10 aspect-square animate-spin"
                alt=""
            />
        </div>
    );
};

export default Loader;
