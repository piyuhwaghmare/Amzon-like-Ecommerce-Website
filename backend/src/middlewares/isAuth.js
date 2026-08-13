import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const isAuth = async (req, res, next) => {
    try {
       let token = req.cookies.token;
       if(!token) {
        return res.status(401).json({message: "User does not have valid token"});
       }

       let verifyToken = jwt.verify(token, process.env.JWT_SECRET);

       if(!verifyToken) {
         return res.status(401).json({message: "User does not have valid token"});
       }

       req.userId = verifyToken.id;
       next();
    }
    catch (error) {
        console.log("isAuth middleware error");
        return res.status(500).json({message: `isAuth Middleware Error ${error}`});
    }
}

export default isAuth;