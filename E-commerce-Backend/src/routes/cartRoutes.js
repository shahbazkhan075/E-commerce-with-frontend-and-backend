import express from 'express';
import { addToCart, deleteAll, deleteCart, getCartByUserId, removeFromCart } from '../controllers/cartControler.js';
const cartRouter=express.Router();
cartRouter.route('/').post(addToCart)
cartRouter.route('/:id').get(getCartByUserId)
cartRouter.delete('/remove/:id', removeFromCart);
cartRouter.delete('/delete/:cartId', deleteCart);
cartRouter.delete('/deleteAll/:id', deleteAll);

export default cartRouter;