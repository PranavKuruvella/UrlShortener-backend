import { saveShortUrl } from "../dao/shortUrl.dao.js";
import shortUrlSchema from "../models/shotUrl.model.js"; // Adjust the path as needed
import { generateNanoid } from "../utils/helper.js";

export const createShortUrlWithoutUser = async(url)=>{
    //Create short URL
    const shortUrl = generateNanoid(7) //generates nanoid
    if(!shortUrl) throw new Error("Short Url not generated")
    await saveShortUrl(url,shortUrl)
    return shortUrl;
}
export const createShortUrlWithUser = async(url,userId)=>{
    //Create short URL
    const shortUrl = generateNanoid(7) //generates nanoid
    await saveShortUrl(url,shortUrl,userId)
    return shortUrl;
}