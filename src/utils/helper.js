import { nanoid } from 'nanoid';
import { cookieOptions } from '../config/cookieOptions.config.js';
import jwt from "jsonwebtoken"

export const generateNanoid = (length) => { //helps to create nanoid
  return nanoid(length);
}
export const signToken = (payload) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }
  return jwt.sign(payload, process.env.JWT_SECRET, {expiresIn:"1d"})
}

export const verifyToken = (token) => {
  const decoded =  jwt.verify(token, process.env.JWT_SECRET)
  return decoded.id //token lo id save avthundhi when we use jwt.sign....verify checks if that token has crt id and is not expired
}