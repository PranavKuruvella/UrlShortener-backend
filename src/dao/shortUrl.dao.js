import shortUrlSchema from "../models/shotUrl.model.js";

export const saveShortUrl = async(url,shortUrl,userId)=>{
  try{
    const newUrl = new shortUrlSchema({
      full_url: url,
      short_url: shortUrl,
    });
    if(userId){
      newUrl.user_id = userId
    }
    await newUrl.save();
  }catch(error){
    throw new Error(error)
  }
}