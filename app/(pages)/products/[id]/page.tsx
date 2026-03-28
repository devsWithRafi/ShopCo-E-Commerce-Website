'use client';

import { addProductToCart } from '@/app/features/cartSlice';
import BreadCrums from '@/components/BreadCrums';
import { Button } from '@/components/ui/button';
import { allProducts } from '@/demo-data/productsData';
import { cn } from '@/lib/utils';
import Rating from '@mui/material/Rating';
import { Check } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { FiMinus } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import ProductDetails from '../_components/ProductDetails';

const ProductViewPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const productId = Array.isArray(id)
        ? Number(id[0].split('---')[1])
        : Number(id?.split('---')[1]);

    const product = allProducts.find((item) => item.id === productId);

    const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
    const [selectedColor, setSelectedColor] = useState<string>(
        product?.colors[0] || '',
    );
    const [selectedSize, setSelectedSize] = useState<string>(
        product?.size[0] || '',
    );

    const [quantity, setQuantity] = useState(1);

    if (!product) {
        alert('Product not found');
        return <p>Product not found</p>;
    }

    const discountedPrice = product.price - product.price * product.discount;

    const addToCart = () => {
        const cartProduct = {
            id: product.id,
            image: product.image[0],
            name: product.title,
            color: selectedColor,
            size: selectedSize,
            price: product.price,
            subTotal: discountedPrice * quantity,
            quantity: quantity,
        };
        dispatch(addProductToCart(cartProduct));
    };

    return (
        <section className="w-full min-h-screen p-5">
            <div className="max-w-[1500px] w-full mx-auto">
                <span className="capitalize">
                    <BreadCrums />
                </span>

                {/* PRODUCT DETAILS TOP */}
                <div className="grid sm:grid-cols-2">
                    {/* left side */}
                    <div className="min-w-full sm:p-5 sm:mt-0 mt-5 sm:pl-0 flex lg:flex-row flex-col-reverse gap-5">
                        <div className="grid lg:grid-cols-1 lg:w-65 grid-cols-3 gap-5 justify-between">
                            {product.image.map((item, index) => (
                                <div
                                    onClick={() => setSelectedImageIndex(index)}
                                    className={cn(
                                        'w-full flex lg:aspect-auto aspect-square items-center justify-center rounded-2xl overflow-hidden bg-[#F0EEED]',
                                        selectedImageIndex === index &&
                                            'border border-zinc-500',
                                    )}
                                    key={index}
                                >
                                    <Image
                                        src={item}
                                        alt=""
                                        width={1000}
                                        height={1000}
                                        className="w-full h-auto"
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="w-full aspect-square flex items-center justify-center bg-[#F0EEED] h-full overflow-hidden rounded-2xl">
                            <Image
                                src={product.image[selectedImageIndex]}
                                alt=""
                                width={1000}
                                height={1000}
                                className="w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* right side */}
                    <div className="flex flex-col lg:justify-between sm:p-5 sm:mt-0 mt-5 gap-5">
                        {/* title */}
                        <h2 className="font-integralCF lg:text-4xl sm:text-3xl text-[30px] leading-none">
                            {product.title}
                        </h2>

                        {/* rating */}
                        <div className="flex items-center sm:gap-5">
                            <Rating
                                name="half-rating"
                                defaultValue={product.rating}
                                size="large"
                                precision={0.5}
                                className="pointer-events-none p-0 m-0 sm:scale-100 scale-80 sm:ml-0 -ml-4"
                            />
                            <span className="sm:text-xl text-md font-medium text-zinc-700">
                                ({product.rating}/
                                <span className="text-zinc-500">5</span> )
                            </span>
                        </div>

                        {/* price */}
                        <div className="flex sm:gap-2 gap-3 items-center">
                            <p className="lg:text-3xl text-2xl font-semibold">
                                ${discountedPrice.toFixed(1)}
                            </p>
                            {product.discount > 0 && (
                                <p className="lg:text-3xl text-2xl line-through font-semibold text-zinc-400 text-">
                                    ${product.price.toFixed(1)}
                                </p>
                            )}
                            {/* discount percentage */}
                            {product.discount > 0 && (
                                <div className="bg-[#FF3333]/10 ml-2 text-[#FF3333] sm:text-sm text-xs font-medium px-3 py-1 rounded-full">
                                    -{product.discount * 100}%
                                </div>
                            )}
                        </div>

                        {/* description */}
                        <p className="text-zinc-400 font-medium lg:text-lg sm:text-md text-sm">
                            {product.description}
                        </p>

                        {/* colors */}
                        <div className="py-5 border-t border-b border-zinc-200">
                            <h2 className="font-medium text-zinc-500">
                                Select Colors
                            </h2>
                            <div className="flex items-center sm:gap-5 gap-3 mt-2">
                                {product.colors.map((color, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedColor(color)}
                                        className="sm:size-10 size-8 aspect-square rounded-full flex items-center justify-center"
                                        style={{ backgroundColor: color }}
                                    >
                                        {selectedColor === color && (
                                            <Check
                                                className="text-white"
                                                size={20}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* products size */}
                        <div className="py-5 -mt-5 border-b border-zinc-200">
                            <h2 className="font-medium text-zinc-500">
                                Choose Size
                            </h2>
                            <div className="flex flex-wrap items-center gap-5 mt-2">
                                {product.size.map((size, index) => (
                                    <Button
                                        key={index}
                                        onClick={() => setSelectedSize(size)}
                                        className={cn(
                                            'p-5 rounded-full bg-gray-100 text-gray-500',
                                            selectedSize === size &&
                                                'bg-primary text-white',
                                        )}
                                    >
                                        {size.toUpperCase()}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        {/* add to cart */}
                        <div className="w-full flex sm:gap-5 gap-2">
                            {/* quantity */}
                            <div className="flex items-center gap-2 bg-gray-100 lg:py-3 sm:py-1 py-0.5 px-5 rounded-full">
                                <FiMinus
                                    onClick={() =>
                                        setQuantity((prev) =>
                                            prev > 1 ? prev - 1 : (prev = 1),
                                        )
                                    }
                                    className="cursor-pointer sm:text-xl text-md"
                                />
                                <span className="sm:px-5 px-2 sm:text-lg text-md">
                                    {quantity}
                                </span>
                                <FiPlus
                                    onClick={() =>
                                        setQuantity((prev) => prev + 1)
                                    }
                                    className="cursor-pointer sm:text-xl text-md"
                                />
                            </div>
                            <button
                                onClick={addToCart}
                                className="lg:p-3.5 p-2.5 shadow-md active:scale-98 transition-all duration-300 rounded-full w-full max-w-full capitalize bg-black text-white sm:text-md text-sm"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>

                {/* PRODUCT DETAILS TOP */}
                <ProductDetails product={product} />
            </div>
        </section>
    );
};

export default ProductViewPage;
