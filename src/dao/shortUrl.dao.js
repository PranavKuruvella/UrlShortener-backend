import shortUrlSchema from "../models/shortUrl.model.js";
import { ConflictError } from "../utils/errorHandler.js";

export const saveShortUrl = async(url,shortUrl,userId)=>{
  try{
    const newUrl = new shortUrlSchema({
      full_url: url,
      short_url: shortUrl,
    });
    if(userId){
      newUrl.user = userId //addes as a new key val pair in the doc if Id exists
    }
    await newUrl.save();
  }catch(error){
    throw new Error(error)
  }
}

export const getCustomSlug = async(slug)=>{
  const exist = await shortUrlSchema.findOne({short_url:slug})
    return exist
}