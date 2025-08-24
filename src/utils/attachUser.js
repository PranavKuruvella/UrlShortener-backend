import { findUserById } from "../dao/userAuth.dao.js"
import { verifyToken } from "./helper.js"

//user login ai unte cookie lo untundhi so using cookie token teskoni user yokka doc ni req lo add chesthunam
export const attachUser = async (req, res, next) => {
  const token = req.cookies.accessToken
  if (!token) return next()

  try {
    const decoded = verifyToken(token)
    const user = await findUserById(decoded)
    if (!user) return next()
    req.user = user
    next()
  } catch (error) {
    console.log(error)
    next()
  }
}