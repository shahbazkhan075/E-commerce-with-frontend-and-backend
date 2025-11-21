import mongoose from 'mongoose'

import dotenv from 'dotenv'
dotenv.config()
const MONGO_URL=process.env.MONGO_URL
const dbConnect=()=>{
    try {
        mongoose.connect(MONGO_URL)
        console.log('database connected successfully');
    } catch (error) {
        console.log(error);
    }
}
export default dbConnect;