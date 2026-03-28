import Image from 'next/image';
import Link from 'next/link';

const image =
    'https://nutyre.co.uk/static/media/emptycart.000ff2e3917dbf02deff.png';

const CartEmptyBox = () => {
    return (
        <div className="mt-10 w-full h-full flex flex-col items-center justify-center">
            <Image
                src={image}
                alt=""
                width={1000}
                height={500}
                className="w-80 pointer-events-none select-none"
            />
            <div className="flex flex-col gap-5 items-center">
                <h2 className="text-3xl text-center font-bold capitalize">
                    Your cart is <span className="text-red-500">Empty</span>
                </h2>
                <p className="font-medium text-center text-zinc-500 text-md capitalize">
                    Must add items on the cart before you proceed to check out
                </p>
                <Link
                    href={'/products'}
                    className="bg-red-500 rounded-full text-white capitalize p-3 px-10"
                >
                    Return to shope
                </Link>
            </div>
        </div>
    );
};

export default CartEmptyBox;
