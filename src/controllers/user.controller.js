
import { getAllUserUrlsDao } from "../dao/userAuth.dao.js"
import wrapAsync from "../utils/tryCatchwrapper.js"

export const getAllUserUrls = wrapAsync(async (req, res) => {
  const { _id } = req.user
  const urls = await getAllUserUrlsDao(_id)
  res.status(200).json({ message: "success", urls })
})