import express from 'express';
import isAuth from '../middlewares/isAuth.js';
import { allOrders, placeOrder, placeOrderRazorpay, removeOrder, updateOrderStatus, userOrders } from '../controllers/orderController.js';
import adminAuth from '../middlewares/adminAuth.js';

const orderRoutes = express.Router();

orderRoutes.post('/placeorder', isAuth, placeOrder);
orderRoutes.post('/razorpay', isAuth, placeOrderRazorpay);

orderRoutes.post('/userorder', isAuth, userOrders);

// for admin

orderRoutes.post('/list', adminAuth, allOrders);
orderRoutes.post('/status', adminAuth, updateOrderStatus);
orderRoutes.post('/remove/:id', adminAuth, removeOrder);

export default orderRoutes;