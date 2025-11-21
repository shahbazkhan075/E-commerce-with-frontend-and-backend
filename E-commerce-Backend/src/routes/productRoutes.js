import express from 'express'
import multer from 'multer'
import path from 'path'
import { addProducts, deleteProduct, getAllProducts, getProductsById, updateProducts } from '../controllers/productController.js'

const productRoutes=express.Router()

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'./images')
    },
    filename:function(req,file,cb){
        cb(null,file.fieldname + "" + Date.now() + path.extname(file.originalname))
    }
})
const upload=multer({storage:storage})

productRoutes.route('/').post(upload.single('images'),addProducts)
productRoutes.route('/').get(getAllProducts)
productRoutes.route('/:id').get(getProductsById)
productRoutes.route('/:id').put(updateProducts)
productRoutes.route('/:id').delete(deleteProduct)
 
export  {productRoutes,upload};