import User from "../models/user.model.js";
import bcrypt from "bcrypt"
import shortUrl from "../models/shortUrl.model.js"

export const findUserByEmail = async (email) => {
  return await User.findOne({ email }); //mongo ki as a keyval kavali to check becomes { email: "john@example.com" }
};

export const  findUserByEmailWithPassword = async (email) => {
  return await User.findOne({ email }).select('+password'); // nrml ga rasthe..as user model lo select:false ani rasam so... elanti fn tho doc return chesthe from Db default ga password field radhu..so we need to add...this is better practice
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

export const getAllUserUrlsDao = async(id)=>{
  return await shortUrl.find({user:id})
}