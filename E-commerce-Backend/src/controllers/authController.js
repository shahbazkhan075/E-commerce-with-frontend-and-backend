import userModel from "../models/Users.js";
import bcrypt from 'bcrypt'
import { generateToken } from "../utils/tokenHelper.js";

const register = async (req, res) => {
    try {
        const { name, email, password, ConfirmPassword, address } = req.body;
        if (password !== ConfirmPassword) {
            return res.status(400).json({
                status: 400,
                message: 'password and confirmpassword must be same'
            })
        }
        const newUser = new userModel({
            name, email, password, address
        })

        await newUser.save()
        res.status(201).json({
            status: 201,
            message: 'user registration successfully',
            data: newUser
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            message: error.message
        })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await userModel.findOne({ email })
        if (!existingUser) {
            return res.status(404).json({
                status: 404,
                message: 'user not found',
            })
        }
        const isMatch = await bcrypt.compare(password, existingUser.password)
        if (!isMatch) {
            return res.status(401).json({
                status: 401,
                message: 'incorrect password',
            })
        }
        const token = generateToken(existingUser);
        // res.send(token)
        const loginUser = {
            _id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
            status: existingUser.status,
            address: existingUser.address,
        }
        res.status(200).json({
            status: 200,
            message: 'login successfully',
            token: token,
            data: loginUser
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}

const fetchLoginUserDetails = async (req, res) => {
    try {
        const userId = req.params.id;
        const existingUser = await userModel.findById(userId)
        if (!existingUser) {
            return res.status(404).json({
                status: 404,
                message: 'please login first'
            })
        }
        res.status(200).json({
            status: 200,
            user: {
                name: existingUser.name,
                email: existingUser.email,
                password: existingUser.password,
                address: existingUser.address,
            }
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}

const updateLoginUserInfo = async (req, res) => {
    try {
        const { name, email, address } = req.body
        const userId = req.params.id;
        
        if (req.user.id !== userId) {
            return res.status(403).json({
                message: "Unauthorized access"
            });
        }

        if (!name && !email && !address) {
            return res.status(404).json({
                status: 404,
                message: 'atleast one feild is required'
            })
        }
        const existingUser = await userModel.findById(userId)
        if (!existingUser) {
            return res.status(404).json({
                status: 404,
                message: "user not found"
            })
        }
        const updatedFields = {
            name: name ? name : existingUser.name,
            email: email ? email : existingUser.email,
            address: address ? address : existingUser.address,
        };
        const upadtedUser = await userModel.findByIdAndUpdate(userId, updatedFields, { new: true })
        res.status(200).json({
            status: 200,
            message: 'profile updated successfully',
            user: upadtedUser
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}

const changePassword=async (req,res)=>{
    try {
        const {lastPassword,newPassword,confirmNewPassword}=req.body
        const userId=req.params.id;
        console.log(lastPassword);
        console.log(newPassword);
        console.log(confirmNewPassword);
        
        const user=await userModel.findById(userId)

        if(req.user.id!==userId){
            return res.status(403).json({
                status:403,
                message:'Unauthorized access'
            })
        }

        if(newPassword!==confirmNewPassword){
            return res.status(404).json({
                status:404,
                message:'newPassWord and confirmNewPassword must be same'
            })
        }

        const isMatch=await bcrypt.compare(lastPassword,user.password)
        if(!isMatch){
            return res.status(401).json({
                status:401,
                message:'Incorrect Password'
            })
        }
        
        const hashedPassword=await bcrypt.hash(newPassword,12)
        const updatePassword=await userModel.findByIdAndUpdate(userId,{password:hashedPassword},{new:true})

        return res.status(200).json({
            status:200,
            message:'password changed successfully',
            user:updatePassword
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}
export { register, login, fetchLoginUserDetails, updateLoginUserInfo,changePassword };