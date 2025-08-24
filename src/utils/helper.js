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
  return jwt.verify(token, process.env.JWT_SECRET)
}