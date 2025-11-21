import express from 'express';
import { addToCart, deleteCart, getCartByUserId, removeFromCart } from '../controllers/cartControler.js';
const cartRouter=express.Router();
cartRouter.route('/').post(addToCart)
cartRouter.route('/:id').get(getCartByUserId)
cartRouter.route('/:id').delete(removeFromCart)
cartRouter.route('/:cartId').delete(deleteCart)
export default cartRouter;