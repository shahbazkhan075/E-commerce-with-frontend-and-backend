import express from 'express'
import { changeUserStatus, getAllusers, getSalesReport } from '../controllers/adminController.js'

const adminRoutes=express.Router();

adminRoutes.route('/users').get(getAllusers)
adminRoutes.route('/user/:id/status').patch(changeUserStatus)
adminRoutes.route('/reports').get(getSalesReport)

export default adminRoutes;