import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
}


const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const exsistItem = state.cartItems.find((x) => x._id === item._id);
            if (exsistItem) {
                // add to the quantity already in the cart, don't replace it
                exsistItem.qty += item.qty ?? 1;
            } else {
                state.cartItems.push({ ...item, qty: item.qty ?? 1 });
            }
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
        },
        updateQty: (state, action) => {
            const { _id, qty } = action.payload;
            const item = state.cartItems.find((x) => x._id === _id);
            if (item) {
                item.qty = Math.max(1, qty);
            }
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
        },
        removefromCart: (state, action) => {
            const items = action.payload;
            state.cartItems = state.cartItems.filter((x) => x._id !== items);
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
        },
        clearCart : (state) => {
    state.cartItems = [];
        localStorage.removeItem('cartItems');
        }

}
});

export const {addToCart , updateQty , removefromCart , clearCart} = cartSlice.actions;

export default cartSlice.reducer;

