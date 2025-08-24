import User from "../models/user.model.js";
import bcrypt from "bcrypt"

export const findUserByEmail = async (email) => {
  return await User.findOne({ email }); //mongo ki as a keyval kavali to check becomes { email: "john@example.com" }
};


export const findUserById = async (id) => {
  return await User.findById(id); //fingById ki as obj akarledhu
};


export const createUser = async ({ name, email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10); // 10 = salt rounds

  const user = new User({
    name,
    email,
    password: hashedPassword,  // Store hashed password
  });

  return await user.save();
};
