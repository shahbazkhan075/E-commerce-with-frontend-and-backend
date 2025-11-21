import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const jwt_seceret = process.env.JWT_SECRET
const JWT_EXPIRES_IN = "1d";
const generateToken = (user) => {
        const token=jwt.sign({
            id: user._id,
            email: user.email,
            role: user.role,
        }, jwt_seceret,
            { expiresIn: JWT_EXPIRES_IN })
        return token;
            // console.log(token);
}

export { generateToken };