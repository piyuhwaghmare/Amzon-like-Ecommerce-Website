import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const genToken = async (userId) => {
    try {
      let token = await jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '7d',
      });
      return token;
    }
    catch (error) {
      console.error('Error generating token:', error);
      throw error;
    }
}

export const genToken1 = async (email) => {
    try {
      let token = await jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: '7d',
      });
      return token;
    }
    catch (error) {
      console.error('Error generating token:', error);
      throw error;
    }
}

