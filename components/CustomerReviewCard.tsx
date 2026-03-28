import { customerReviewType } from '@/@types/types';
import { Card, CardDescription, CardTitle } from './ui/card';
import Rating from '@mui/material/Rating';
import CardContent from '@mui/material/CardContent';
import { Check } from 'lucide-react';

interface iProps {
    review: customerReviewType;
    className?: string;
}

const CustomerReviewCard = ({ review, className }: iProps) => {
    return (
        <Card className={className}>
            <CardContent>
                <Rating
                    name="half-rating"
                    defaultValue={review.rating}
                    size="medium"
                    precision={0.5}
                    className="pointer-events-none p-0 m-0 sm:scale-100 scale-90 sm:ml-0 -ml-2"
                />
                <div className="flex items-center gap-3">
                    <CardTitle className="font-poppins capitalize sm:text-xl text-lg sm:mt-3 mt-1 font-bold">
                        {review.name}
                    </CardTitle>

                    <div className="bg-green-400 p-1 m-0 -mb-3 rounded-full inline-block">
                        <Check size={12} className="text-white" />
                    </div>
                </div>
                <CardDescription className="sm:text-sm text-xs text-gray-500 sm:mt-5 mt-3">{`"${review.text}"`}</CardDescription>
            </CardContent>
        </Card>
    );
};

export default CustomerReviewCard;
