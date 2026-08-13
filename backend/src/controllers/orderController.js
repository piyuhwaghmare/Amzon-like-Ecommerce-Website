import Order from "../models/orderModel.js";
import User from "../models/User.js";
import razorpay from 'razorpay';
import dotenv from 'dotenv';
dotenv.config();

const razorpayInstance = new razorpay({
   key_id: process.env.RAZORPAY_KEY_ID,
   key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// For User

export const placeOrder = async (req, res) => {
   try {
      const {items, amount, address} = req.body;
        const userId = req.userId;
        const orderData = {
            items,
            amount,
            userId,
            address,
            paymentMethod: "Cash on Delivery",
            payment: false,
            date: Date.now()
        }
        const newOrder = new Order(orderData);
        await newOrder.save();

        await User.findByIdAndUpdate(userId, {cartData:{}});
        return res.status(201).json({message: "Order placed successfully", order: newOrder});
   } catch (error) {
     console.log(error);
     return res.status(500).json({message: "placeOrder error"});
   }
}

export const userOrders = async (req, res) => {
   try {
      const userId = req.userId;
      const orders = await Order.find({userId})
      return res.status(200).json(orders)
   } catch (error) {
      console.log(error)
      return res.status(500).json({message: "userOrders error"})
   }
}

// For Admin

export const allOrders = async (req, res) => {
   try {
      const orders = await Order.find({});
      return res.status(200).json(orders);
   } catch (error) {
     console.log(error);
     return res.status(500).json({message: "allOrders error"});
   }
}

export const updateOrderStatus = async (req, res) => {
   try {
      const {orderId, status} = req.body;
      const order = await Order.findByIdAndUpdate(orderId, {status}, {new: true});
      return res.status(201).json({message: "Order status updated", order});
   } catch (error) {
      console.log(error);
      return res.status(500).json({message: "updateOrderStatus error"});
   }
}

export const removeOrder = async (req, res) => {
    try {
      let {id} = req.params;
      const order = await Order.findByIdAndDelete(id);
      if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        
        return res.status(200).json({ success: true, message: "Deleted", order });
    }
    catch (error) {
      console.log("Remove Product error");
      return res.status(500).json({message:`RemoveProduct error ${error}`});
    }
}

export const placeOrderRazorpay = async (req, res) => {
   try {

      const {items, amount, address} = req.body;
      const userId = req.userId;
      const orderData = {
         items,
         amount,
         userId,
         address,
         paymentMethod: 'Razorpay',
         payment: false,
         date: Date.now()
      }

      const newOrder = new Order(orderData);
      await newOrder.save();

      const options = {
         amount: amount * 100,
         currency: 'INR',
         receipt: newOrder._id.toString()
      };

      await razorpayInstance.orders.create(options, (error, order)=>{
         if(error) {
            console.log(error)
            return res.status(500).json(error)
         }
         res.status(200).json(order)
      })

   } catch (error) {
     console.log(error);
     return res.status(500).json({message: "placeOrderRazorpay error"});
   }
}