import mongoose from 'mongoose'

const CartSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'products',
        required:true

    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    cartImage: {
        type: String,
    }
}, { timestamps: true })

CartSchema.pre('save',async function(next){
    try {
        if(!this.name || !this.description || !this.price || !this.quantity || !this.productId || !this.userId){
            const error=new Error('all feilds are required')
            return next(error)
        }
        next();
    } catch (error) {
        return next(error)
    }
})
const cartModel=mongoose.model('carts',CartSchema)
export default cartModel;