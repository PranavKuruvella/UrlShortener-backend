import shortUrl from "../models/shotUrl.model.js";

export const getShortUrl = async(id)=>{ //id from redirectUrl.controller as url -> shorturl ani ardham
  const result = await shortUrl.findOne({short_url : id})
  return result
}
