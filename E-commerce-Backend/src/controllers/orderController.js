import orderModel from '../models/Orders.js'
import productModel from '../models/Products.js';
const addOrder = async (req, res) => {
    try {
        const { userId, products, totalAmount } = req.body;
        const prod = await productModel.findById(products[0].productId)
        if (!prod) {
            return res.status(404).json({
                status: 404,
                message: `Product not found`
            });
        }
        if(prod.stock===0){
            return res.status(400).json({
                status: 400,
                message: `product unavailable`
            });
        }
        if (prod.stock < products[0].quantity) {
            return res.status(400).json({
                status: 400,
                message: `product ${products[0].quantity} has only quantity left`
            });

        }
        
        await productModel.findByIdAndUpdate(products[0].productId,
            { $inc: { stock: -products[0].quantity } }
        )

        const newOreder = new orderModel({
            userId,
            products,
            totalAmount
        })
        await newOreder.save()
        res.status(201).json({
            status: 201,
            message: 'order confirmed',
            product: newOreder
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}

const getAllOrdersByUserId = async (req, res) => {
    try {
        const userId = req.params.userId;
        const allOrders = await orderModel.find({ userId })
        if (!allOrders) {
            return res.status(404).json({
                status: 404,
                message: 'orders not found'
            })
        }
        console.log(allOrders);
        res.status(200).json({
            status: 200,
            message: 'order fetched suceessfully',
            orders: allOrders
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}
const getAllOrders = async (req, res) => {
    try {
        const page=parseInt(req.query.page)||1;
        const limit=6;
        const totalOrders=await orderModel.countDocuments();
        const totalPages=Math.ceil(totalOrders/limit);
        const nextPage=page<totalPages?page+1:null;

        const allOrders = await orderModel.find().skip((page-1)*limit).limit(limit);
        if (!allOrders) {
            return res.status(404).json({
                status: 404,
                message: 'orders not found'
            })
        }
        console.log(allOrders);
        res.status(200).json({
            status: 200,
            message: 'order fetched suceessfully',
            orders: allOrders,
            page,
            nextPage,
            totalPages,
            totalOrders

        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}

const updateOrderStatus = async (req, res) => {
    try {
        const _id = req.params.id;
        const { status } = req.body;
        const orderIs = await orderModel.findByIdAndUpdate(_id, { status }, { new: true })
        if (!orderIs) {
            return res.status(404).json({
                status: 404,
                message: 'orders not found'
            })
        }
        res.status(200).json({
            status: 200,
            message: 'order status updated suceessfully',
            orders: orderIs
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}
export { addOrder, getAllOrdersByUserId, updateOrderStatus, getAllOrders }