'use client';

import { updateProductData } from '@/app/features/cartSlice';
import { RootState } from '@/app/store/store';
import BreadCrums from '@/components/BreadCrums';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import cuponIcon from "@/assets/cuponIcon.svg"
import { Button } from '@/components/ui/button';
import CartEmptyBox from './_components/CartEmptyBox';

const CartPage = () => {
    const products = useSelector((state: RootState) => state.cartSlice);
    const dispatch = useDispatch()

    const updateQuantity = (id: number | string, quantity: number, price: number) => {
        dispatch(updateProductData({
          id, data: {quantity, subTotal: price * quantity}
        }))
    }

    const discount = 0.2;
    const deliveryFee = 15;

    const subTotalPrice = products.reduce((curr, acc) => curr + acc.subTotal, 0)
    const discountAmount = subTotalPrice * discount
    const totalPrice = products.length > 0 ? (subTotalPrice - discountAmount) + deliveryFee : 0

    return (
        <section className="w-full p-5">
            <div className="w-full max-w-[1500px] mx-auto">
                <BreadCrums />
                <h2 className="sm:text-4xl text-2xl font-integralCF mt-3">Your Cart</h2>

                {/* PRODUCT CART */}
                {products.length > 0 ? (
                  <div className="flex md:flex-row flex-col items-start justify-between gap-5 mt-7">
                      {/* cart left */}
                      <div className="rounded-2xl border border-gray-200 sm:min-w-100 w-full">
                          {products.map((item, index) => (
                              <div key={item.id} className={cn('flex gap-5 w-full sm:p-5 p-3 border-b border-gray-200',
                                  index === products.length - 1 && 'border-b-0 '
                              )}>

                                  {/* product image */}
                                  <div className="overflow-hidden lg:min-w-35 sm:min-w-30 min-w-25 lg:max-w-35 sm:max-w-30 max-w-25 aspect-square rounded">
                                      <Image
                                          src={item.image}
                                          alt={item.name}
                                          width={300}
                                          height={300}
                                          className="w-full h-auto"
                                      />
                                  </div>

                                  {/* product details */}
                                  <div className='w-full overflow-hidden'>
                                      <h2 className='font-semibold capitalize max-w-[90%] text-nowrap overflow-hidden lg:text-2xl text-ellipsis sm:text-lg text-md'>
                                          {item.name.length > 30 ? item.name.toLowerCase().slice(0, 30) + '...' : item.name.toLowerCase()}
                                      </h2>
                                      <p className='text-zinc-800 lg:text-lg sm:text-sm text-xs'>Size: <span className='text-zinc-500'>{item.size}</span></p>
                                      <p className='flex items-center gap-2 text-zinc-800 lg:text-lg sm:text-sm text-xs'>Color:
                                        <span style={{backgroundColor: item.color}} className='lg:p-2 p-1.5 rounded-full' />
                                      </p>
                                      {/* price & quantity */}
                                      <div className='flex items-center justify-between '>
                                        <h2 className='font-semibold lg:text-2xl sm:text-xl text-lg'>${item.subTotal}</h2>

                                        <div className="flex items-center gap-2 bg-gray-100 sm:px-5 px-3 py-2 rounded-full">
                                            <FiMinus onClick={() => updateQuantity(item.id, item.quantity > 1 ? item.quantity - 1 : 1, item.price)} 
                                            className="cursor-pointer md:text-xl sm:text-md text-sm" />
                                            <span className="lg:px-5 sm:px-3 px-1 md:text-lg sm:text-sm text-xs">{item.quantity}</span>
                                            <FiPlus onClick={() => updateQuantity(item.id, item.quantity + 1, item.price)} 
                                            className="cursor-pointer md:text-xl sm:text-md text-sm" />
                                        </div>
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </div>

                      {/* cart right */}
                      <div className='rounded-2xl p-5 border border-gray-200 lg:min-w-120 md:min-w-80 md:max-w-140 w-full'>
                          <h2 className='font-semibold capitalize lg:text-xl text-lg'>Order Summary</h2>
                          {/* subtotal */}
                          <div className='py-4 flex flex-col gap-5 mt-3 border-b border-gray-200'>
                              <div className='flex lg:text-lg text-md text-gray-500 items-center justify-between gap-5 w-full'>
                                Subtotal <span className='font-semibold lg:text-xl text-lg text-primary'>${subTotalPrice.toFixed(2)}</span>
                              </div>
                              <div className='flex lg:text-lg text-md text-gray-500 items-center justify-between gap-5 w-full'>
                                Discount (-{discount * 100}%) <span className='font-semibold lg:text-xl text-lg text-red-500'>-${discountAmount.toFixed(2)}</span>
                              </div>
                              <div className='flex lg:text-lg text-md text-gray-500 items-center justify-between gap-5 w-full'>
                                Delivery Fee <span className='font-semibold lg:text-xl text-lg text-primary'>${deliveryFee.toFixed(2)}</span>
                              </div>
                          </div>

                          {/* total */}
                          <div className='flex text-primary py-4 items-center justify-between gap-5 w-full'>
                              Total <span className='font-semibold lg:text-2xl text-xl text-primary'>${totalPrice.toFixed(2)}</span>
                          </div>

                          {/* promo code */}
                          <div className='w-full flex lg:flex-row md:flex-col sm:flex-row flex-col items-center justify-between gap-4 mt-2'>
                              <div className='bg-gray-100 flex items-center gap-3 text-gray-500 h-12 rounded-full px-5 w-full'>
                                <Image src={cuponIcon} alt='' width={20} height={20}/>
                                <input type="text" placeholder='Add promo code' className='w-full border-none outline-none'/>
                              </div>
                              <Button className='h-12 rounded-full px-10 lg:w-auto md:w-full sm:w-auto w-full'>Apply</Button>
                          </div>

                          {/* checkout button */}
                          <Button 
                            className='rounded-full capitalize w-full p-6 lg:mt-5 md:mt-3 sm:mt-5 mt-3' 
                            disabled={totalPrice <= 0}>
                              Go to checkout
                          </Button>
                      </div>
                  </div>
                ): (
                  <CartEmptyBox />
                )}

            </div>
        </section>
    );
};

export default CartPage;
