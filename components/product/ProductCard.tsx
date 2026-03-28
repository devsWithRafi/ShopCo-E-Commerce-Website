'use client';
import { ProductType } from '@/@types/types';
import Image from 'next/image';
import Rating from '@mui/material/Rating';
import { RiHeartLine } from 'react-icons/ri';
import { RiShoppingCartLine } from 'react-icons/ri';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import { useRouter } from 'next/navigation';

interface iProps {
    product: ProductType;
}

const ProductCard = ({ product }: iProps) => {
    const discountedPrice = product.price - product.price * product.discount;
    const cartPoducts = useSelector((state: RootState) => state.cartSlice);
    const router = useRouter();

    const isInCart: boolean = cartPoducts.some(
        (item) => item.id === product.id,
    );

    const redirectToProductViewPage = () => {
        router.push(
            `products/${product.title.toLowerCase().replaceAll(' ', '-')}---${product.id}?category=${product.gender}&type=${product.type}`,
        );
    };

    return (
        <div
            onClick={redirectToProductViewPage}
            className="cursor-pointer group"
        >
            {/* image container */}
            <div className="w-full relative rounded-2xl aspect-square overflow-hidden flex items-center justify-center">
                {product.image.length > 0 && (
                    <Image
                        src={product.image[0]}
                        alt={product.title}
                        width={300}
                        height={300}
                        className="w-full select-none group-hover:scale-105 transition-transform duration-300 ease-in-out"
                    />
                )}
                {/* wishlist button */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
                    <button onClick={(e) => e.stopPropagation()}
                    className="bg-white p-2 hover:text-gray-500 transition-all duration-300 shadow-md rounded-full cursor-pointer">
                        <RiHeartLine size={20} />
                    </button>
                    <button
                        onClick={(e) => e.stopPropagation()}
                        className={`p-2 transition-all duration-300 shadow-md rounded-full cursor-pointer 
                            ${isInCart ? 'bg-black text-white' : 'bg-white hover:text-gray-500'}`}
                    >
                        <RiShoppingCartLine size={20} />
                    </button>
                </div>
                {/* discount percentage */}
                {product.discount > 0 && (
                    <span className="bg-red-500 shadow-red-500 shadow-xl/20 absolute sm:top-3 top-2 sm:left-3 left-2 text-white sm:text-sm text-[10px] font-medium sm:px-3 px-2 sm:py-1 py-0.5 rounded">
                        -{product.discount * 100}%
                    </span>
                )}
            </div>

            {/* details */}
            <div className="font-poppins mt-3 flex flex-col sm:gap-2 gap-0 px-1 overflow-hidden">
                <h2 className="font-semibold text-ellipsis text-nowrap overflow-hidden capitalize sm:text-xl text-sm">
                    {product.title.toLowerCase()}
                </h2>

                {/* ratting */}
                <div className="w-full flex items-center">
                    <Rating
                        name="half-rating"
                        defaultValue={product.rating}
                        size="medium"
                        precision={0.5}
                        className="pointer-events-none p-0 m-0 sm:scale-100 scale-70 sm:ml-0 -ml-10"
                    />
                    <p className="sm:ml-3 -ml-3 text-gray-700 sm:text-sm text-xs">
                        ({product.rating}/
                        <span className="text-gray-500">5</span>)
                    </p>
                </div>

                {/* price */}
                <div className="flex sm:gap-2 gap-1 items-center">
                    <p className="sm:text-xl text-md font-semibold">
                        ${discountedPrice.toFixed(1)}
                    </p>
                    {product.discount > 0 && (
                        <p className="sm:text-xl text-md line-through font-semibold text-zinc-400">
                            ${product.price.toFixed(1)}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
