import { getShortUrl} from "../dao/redirectUrl.dao.js"

export const redirectFromShortUrl = async (req, res) => {
  const { id } = req.params;

  const url = await getShortUrl(id); // Get from DB

  if (url) {
    res.redirect(url.full_url); // Redirect to the full URL
  } else {
    res.status(404).send("Not found"); // No match in DB
  }
};
