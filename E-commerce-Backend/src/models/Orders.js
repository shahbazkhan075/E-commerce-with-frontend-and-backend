import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'users',
      required: true
    },
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'products',
          required: true
        },
        quantity: {
          type: Number,
          required: true,
          min: 1
        },
        price: {
          type: Number,
          required: true
        },
        productImage:{
          type:String
        },
        productDescription:{
          type:String
        },
        productName:{
          type:String
        }
      }
    ],
    totalAmount: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ['Pending', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

orderSchema.pre('save', async function (next) {
  try {
    if (!this.userId || !this.products || !this.totalAmount) {
      const err = new Error('all fields are required')
      return next(err)
    }
    next()
  } catch (error) {
    return next(error)
  }
})
const orderModel = mongoose.model('orders', orderSchema);
export default orderModel;
