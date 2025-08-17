import express from "express";
import { createShortUrl } from "../controllers/shortUrl.controller.js";

const router = express.Router();

router.post("/",createShortUrl);
//createShortUrl -> url undha ledha check chesthundhi then && client ki shorten aina url pampisthundhi
//createShortUrlWithoutUser -> nano id create chesi db lo save cheyadaniki pampisthundhi
//saveShortUrl -> db lo save chesthundhi


export default router;
