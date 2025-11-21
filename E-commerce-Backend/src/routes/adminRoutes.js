import express from 'express'
import { changeUserStatus, getAllusers } from '../controllers/adminController.js'

const adminRoutes=express.Router();

adminRoutes.route('/users').get(getAllusers)
adminRoutes.route('/user/:id/status').patch(changeUserStatus)

export default adminRoutes;