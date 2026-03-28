export interface ProductType {
    id: number | string;
    title: string;
    price: number;
    discount: number;
    description: string;
    colors: string[];
    size: string[];
    rating: number;
    image: string[];
    type: string;
    style: string;
    gender: string;
    reviews: customerReviewType[];
}

export interface customerReviewType {
    id: number | string;
    name: string;
    rating: number;
    text: string;
}

export interface FaqsType {
    id: number | string;
    question: string;
    answer: string;
}
