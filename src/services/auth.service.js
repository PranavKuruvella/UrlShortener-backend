
import { createUser, findUserByEmail, findUserByEmailWithPassword } from "../dao/userAuth.dao.js"
import { ConflictError, UnauthorizedError } from "../utils/errorHandler.js"
import { signToken } from "../utils/helper.js"
import bcrypt from "bcrypt"

export const registerUserInDb = async (name, email, password) => {
  const user = await findUserByEmail(email)
  if (user) throw new ConflictError("User already Exists")

  const newUser = await createUser({ name, email, password }) //edhi kuda same we need as keyVal pairs to save
  const token = signToken({ id: newUser._id })
  return { token, user: newUser }
}

export const loginUserWithDb = async (email, password) => {
  const user = await findUserByEmailWithPassword(email); //password is added here..we need to remove it else it can go to client side

  if (!user) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const token = signToken({ id: user._id }); // Generate JWT

  // remove password before returning user object
  const { password: _, ...safeUser } = user.toObject();

  return { token, user: safeUser };
};