import jwt from 'jsonwebtoken';
import config from '../config';


export const generateToken = (payload: any) => {
  return jwt.sign(payload, config.jwtSecret as string, { expiresIn: "10d" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.jwtSecret as string);
};