import express from 'express';
import { addCategory, deleteCategory, getAllCategory } from '../controllers/categoryController.js';
const categoryRoutes=express.Router()

categoryRoutes.route('/').post(addCategory)
categoryRoutes.route('/').get(getAllCategory)
categoryRoutes.route('/:id').delete(deleteCategory)

export default categoryRoutes