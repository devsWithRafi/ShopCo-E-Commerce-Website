import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface cartProductType {
    id: number | string;
    image: string;
    name: string;
    color: string;
    size: string;
    price: number;
    subTotal: number;
    quantity: number;
}

const initialState: cartProductType[] = [];

const cartSlice = createSlice({
    name: 'cartSlice',
    initialState,
    reducers: {
        addProductToCart: (state, action: PayloadAction<cartProductType>) => {
            const isExist = state.find((item) => item.id === action.payload.id);
            if (isExist) {
                const productIndex = state.findIndex(
                    (item) => item.id === isExist.id,
                );
                state.splice(productIndex, 1);
            } else {
                state.push(action.payload);
            }
        },
        removeProductToCart: (
            state,
            action: PayloadAction<{ id: number | string }>,
        ) => {
            const productIndex = state.findIndex(
                (item) => item.id === action.payload.id,
            );
            if (productIndex !== -1) {
                state.splice(productIndex, 1);
            }
        },
        updateProductData: (
            state,
            action: PayloadAction<{
                id: number | string;
                data: Partial<cartProductType>;
            }>,
        ) => {
            const item = state.find((p) => p.id === action.payload.id);
            if (item) {
                Object.assign(item, action.payload.data);
            }
        },
        clearCartState: (state, _action) => {
            state.length = 0;
        },
    },
});

export const {
    addProductToCart,
    removeProductToCart,
    clearCartState,
    updateProductData,
} = cartSlice.actions;
export default cartSlice.reducer;
