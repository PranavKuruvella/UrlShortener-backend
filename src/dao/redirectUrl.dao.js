import shortUrl from "../models/shortUrl.model.js";

export const getShortUrl = async(id)=>{ //id from redirectUrl.controller as url -> shorturl ani ardham
  const result = await shortUrl.findOneAndUpdate({short_url : id},{$inc:{clicks:1}}) //shorturl tho click chesthe db ki req pampisthunam ga...so yevaro click chesaru ani ardham so we increment clicks!
  return result
}
//redirectUrl.controller.js lo error handling rasam -- shortUrl undha ledha ani matrame err oche chance undhi soo akkada rasamuu!!