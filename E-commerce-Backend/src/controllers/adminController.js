import userModel from '../models/Users.js'

const getAllusers=async (req,res)=>{
    try {
        const allUsers=await userModel.find();
        if(!allUsers || allUsers.length===0){
            return res.status(404).json({
                status:404,
                message:'no any users yet'
            })
        }
        res.status(200).json({
            status:200,
            message:'users fetched successfully',
            users:allUsers
        })
    } catch (error) {
        return res.status(500).json({
            status:500,
            error:error.message
        })
    }
}

const changeUserStatus=async(req,res)=>{
    try {
        const _id=req.params.id;
        const {status}=req.body;
        const updatedStatus=await userModel.findByIdAndUpdate(_id,{status})
        if(!updatedStatus){
            return res.status(404).json({
                status:404,
                message:'user not found'
            })
        }
        res.status(200).json({
            status:200,
            message:'user status updated successfully',
            users:updatedStatus
        })
    } catch (error) {
        return res.status(500).json({
            status:500,
            error:error.message
        })
    }
}
export {getAllusers,changeUserStatus}