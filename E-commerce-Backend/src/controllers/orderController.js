import orderModel from '../models/Orders.js'
const addOrder=async(req,res)=>{
    try {
        const {userId,products,totalAmount}=req.body;
        const newOreder=new orderModel({
            userId,
            products,
            totalAmount
        })
        await newOreder.save()
        res.status(201).json({
            status:201,
            message:'order confirmed',
            product:newOreder
        })
    } catch (error) {
        return res.status(500).json({
            status:500,
            error:error.message
        })
    }
}

const getAllOrdersByUserId=async(req,res)=>{
    try {
        const userId=req.params.userId;
        const allOrders=await orderModel.find({userId})
        if(!allOrders){
            return res.status(404).json({
                status:404,
                message:'orders not found'
            })
        }
        console.log(allOrders);
        res.status(200).json({
            status:200,
            message:'order fetched suceessfully',
            orders:allOrders
        })
    } catch (error) {
         return res.status(500).json({
            status:500,
            error:error.message
        })
    }
}
const getAllOrders=async(req,res)=>{
    try {
        const allOrders=await orderModel.find()
        if(!allOrders){
            return res.status(404).json({
                status:404,
                message:'orders not found'
            })
        }
        console.log(allOrders);
        res.status(200).json({
            status:200,
            message:'order fetched suceessfully',
            orders:allOrders
        })
    } catch (error) {
         return res.status(500).json({
            status:500,
            error:error.message
        })
    }
}

const updateOrderStatus=async(req,res)=>{
    try {
        const _id=req.params.id;
        const {status}=req.body;
        const orderIs=await orderModel.findByIdAndUpdate(_id,{status},{new:true})
        if(!orderIs){
            return res.status(404).json({
                status:404,
                message:'orders not found'
            })
        }
        res.status(200).json({
            status:200,
            message:'order status updated suceessfully',
            orders:orderIs
        })
    } catch (error) {
        return res.status(500).json({
            status:500,
            error:error.message
        })
    }
}
export {addOrder,getAllOrdersByUserId,updateOrderStatus,getAllOrders}