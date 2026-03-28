import { TfiEmail } from 'react-icons/tfi';
import { Button } from '../ui/button';

const SubscribeNewsletter = () => {
    return (
        <>
            <h2 className="font-integralCF lg:text-5xl sm:text-4xl text-2xl text-white text-left">
                STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
            </h2>
            <div className="flex flex-col gap-4 lg:w-120 md:w-70 w-full md:mt-0 mt-5">
                <div className="bg-white rounded-full text-gray-500 flex items-center gap-2 w-full lg:h-12 h-10 px-5">
                    <TfiEmail size={20} />
                    <input
                        type="text"
                        placeholder="Enter your email address"
                        className="bg-transparent border-none outline-none h-full w-full"
                    />
                </div>
                <Button className="capitalize lg:h-12 h-10 rounded-full bg-white text-black">
                    Subscribe to Newsletter
                </Button>
            </div>
        </>
    );
};

export default SubscribeNewsletter;
