import wrapAsync from "../utils/tryCatchwrapper.js"
import { registerUserInDb,loginUserWithDb } from "../services/auth.service.js"
import { cookieOptions } from "../config/cookieOptions.config.js"
import { BadRequestError } from "../utils/errorHandler.js"

export const registerUser = wrapAsync(async (req, res) => {
  const { name, email, password } = req.body

  // Basic validation
  if (!name || !email || !password) {
    throw new BadRequestError("Name, email, and password are required")
  }

  const token = await registerUserInDb(name, email, password)
  res.cookie("accessToken", token, cookieOptions)
  res.status(201).json({
    success: true,
    message: "Registration Successful",
    token
  })
})

export const loginUser = wrapAsync(async (req, res) => {
  const {email,password} = req.body
  const token = await loginUserWithDb(email,password)

  res.cookie("accessToken", token, cookieOptions)
  res.status(201).json({
    success: true,
    message: "Login Successful",
    token
  })
})

