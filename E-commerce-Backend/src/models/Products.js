import mongoose from 'mongoose'
const productSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    stock:{
        type:Number,
        required:true
    },
    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'categories'
    },
    image:{
        type:String,
        required:true
    }
},{ timestamps: true })

productSchema.pre('save',async function(next){
    try {
        if(!this.name || !this.description || !this.price || !this.stock || !this.categoryId || !this.image){
            const err=new Error('all fields are required');
            return next(err)
        }
        next()
    } catch (error) {
        return next(error)
    }
})
const productModel=mongoose.model('products',productSchema)
export default productModel;