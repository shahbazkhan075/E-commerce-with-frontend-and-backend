import mongoose from "mongoose";

const categorySchema=mongoose.Schema({
    name:{
            type:String,
            required:true
    }
},{timestamps:true})

categorySchema.pre('save',async function(next){
    try {
        if(this.isNew){
            const existingCategory=await mongoose.models.categories.findOne({name:this.name})
            if(existingCategory){
                const err=new Error('categoty already exists');
                return next(err)
            }
        }
        next()
    } catch (error) {
        return next(error)
    }
})

const categoryModel=mongoose.model('categories',categorySchema)
export default categoryModel;