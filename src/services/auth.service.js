
import { createUser, findUserByEmail } from "../dao/userAuth.dao.js"
import { ConflictError } from "../utils/errorHandler.js"
import { signToken } from "../utils/helper.js"

export const registerUserInDb = async (name, email, password) => {
  const user = await findUserByEmail(email)
  if (user) throw new ConflictError("User already Exists")

  const newUser = await createUser({ name, email, password }) //edhi kuda same we need as keyVal pairs to save
  const token = signToken({ id: newUser._id })
  return token
}