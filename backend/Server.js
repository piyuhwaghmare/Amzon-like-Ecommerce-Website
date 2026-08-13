import express from 'express';
import connectDB from './src/config/db.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import cartRoutes from './src/routes/cartRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';

const app = express();

const PORT =  9000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
}));

app.use(cookieParser());

connectDB();

app.use('/api/auth', authRoutes);

app.use('/api/user', userRoutes);

app.use('/api/product', productRoutes);

app.use('/api/cart', cartRoutes);

app.use('/api/order', orderRoutes);

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});