import wrapAsync from "../utils/tryCatchwrapper.js"
import { registerUserInDb, loginUserWithDb } from "../services/auth.service.js"
import { cookieOptions } from "../config/cookieOptions.config.js"
import { BadRequestError } from "../utils/errorHandler.js"

export const registerUser = wrapAsync(async (req, res) => {
  const { name, email, password } = req.body

  // Basic validation
  if (!name || !email || !password) {
    throw new BadRequestError("Name, email, and password are required")
  }

  const { token, user } = await registerUserInDb(name, email, password)

  req.user = user; // attach user to request for next middleware/controllers and no checking for further req

  res.cookie("accessToken", token, cookieOptions)
  res.status(201).json({
    success: true,
    message: "Registration Successful",
    token
  })
})

export const loginUser = wrapAsync(async (req, res) => {
  const { email, password } = req.body
  const { token, user } = await loginUserWithDb(email, password) //token and user -- token cookie lo , user req lo

  req.user = user; // attach user to request for next middleware/controllers and no checking for further req

  res.cookie("accessToken", token, cookieOptions)
  res.status(201).json({
    user: user,
    success: true,
    message: "Login Successful",
    token
  })
})


export const getCurrUser = wrapAsync(async (req, res) => {
  res.status(200).json({ user: req.user })
})