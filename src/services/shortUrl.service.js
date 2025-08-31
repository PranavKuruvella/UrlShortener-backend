import { getCustomSlug, saveShortUrl } from "../dao/shortUrl.dao.js";
import shortUrlSchema from "../models/shortUrl.model.js"; // Adjust the path as needed
import { ConflictError } from "../utils/errorHandler.js";
import { generateNanoid } from "../utils/helper.js";

export const createShortUrlWithoutUser = async(url)=>{
    //Create short URL
    const shortUrl = generateNanoid(7) //generates nanoid
    if(!shortUrl) throw new Error("Short Url not generated")
    await saveShortUrl(url,shortUrl)
    return shortUrl;
}
export const createShortUrlWithUser = async(url,userId,slug = null)=>{
    
    if(slug) {
        const exist = await getCustomSlug(slug)
        if(exist) throw new ConflictError("This Custom Url already Exist")
    }
        
    const shortUrl = slug || generateNanoid(7) //slug unte slug ledha shortUrl from nanoid
    await saveShortUrl(url,shortUrl,userId)
    return shortUrl;
}