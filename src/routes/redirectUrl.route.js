import express from "express";
import { redirectFromShortUrl} from "../controllers/redirectUrl.controller.js";

const router = express.Router()

router.get("/:id",redirectFromShortUrl)
//redirectFromShortUrl -> controlleruu url undha ledha check chesthundhi and later it redirects to fullUrl
//getShortUrl -> db nunchi original url ni find chesthundhi using shortUrl
export default router;