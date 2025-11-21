import express from 'express'
import { fetchLoginUserDetails, login, register } from '../controllers/authController.js'

const authRoutes=express.Router()

authRoutes.route('/register').post(register)
authRoutes.route('/login').post(login)
authRoutes.route('/profile/:id').get(fetchLoginUserDetails)

export default authRoutes
