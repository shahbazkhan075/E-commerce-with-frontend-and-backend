import express from 'express'
import { addOrder, getAllOrders, getAllOrdersByUserId, updateOrderStatus } from '../controllers/orderController.js'

const orderRoutes=express.Router()

orderRoutes.route('/').post(addOrder)
orderRoutes.route('/:userId').get(getAllOrdersByUserId)
orderRoutes.route('/').get(getAllOrders)
orderRoutes.route('/:id').put(updateOrderStatus)

export default orderRoutes;