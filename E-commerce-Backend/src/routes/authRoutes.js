import express from 'express'
import { changePassword, fetchLoginUserDetails, login, register, updateLoginUserInfo } from '../controllers/authController.js'
import verifyToken from '../middlewares/authMiddleware.js'

const authRoutes=express.Router()

authRoutes.route('/register').post(register)
authRoutes.route('/login').post(login)
authRoutes.route('/profile/:id').get(verifyToken,fetchLoginUserDetails)
authRoutes.route('/update/:id').put(verifyToken,updateLoginUserInfo)
authRoutes.route('/changePassword/:id').put(verifyToken,changePassword)

export default authRoutes
