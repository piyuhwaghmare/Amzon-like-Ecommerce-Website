import { registration, Login, Logout, googleLogin, adminLogin} from "../controllers/authController.js";
import express from 'express';

const authRoutes = express.Router();

authRoutes.post('/registration', registration);

authRoutes.post('/login', Login);   

authRoutes.get('/logout', Logout);

authRoutes.post('/googlelogin', googleLogin);

authRoutes.post('/adminlogin', adminLogin)

export default authRoutes;