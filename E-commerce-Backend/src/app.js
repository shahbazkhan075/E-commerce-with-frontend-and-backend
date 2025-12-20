import express from 'express';
import cors from 'cors'
import dbConnect from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import {productRoutes} from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import cartRouter from './routes/cartRoutes.js';

const app=express();
dbConnect()

app.use(express.json())
app.use('/images', express.static('images'));
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use('/api/auth',authRoutes)
app.use('/api/category',categoryRoutes)
app.use('/api/products',productRoutes)
app.use('/api/orders',orderRoutes)
app.use('/api/admin',adminRoutes)
app.use('/api/cart',cartRouter)

export default app;