import { getShortUrl } from "../dao/redirectUrl.dao.js"
import wrapAsync from "../utils/tryCatchwrapper.js";

export const redirectFromShortUrl = wrapAsync(async (req, res) => {
  const { id } = req.params;
  const url = await getShortUrl(id); // Get from DB

  if (url) {
    res.redirect(url.full_url); // Redirect to the full URL
  } else {
    throw new Error("Short Url not found") // No match in DB && general error kadha
  }

});
