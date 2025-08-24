import express from "express";
import { createShortUrlWithoutUser, createShortUrlWithUser } from "../services/shortUrl.service.js";
import { BadRequestError } from '../utils/errorHandler.js'
import wrapAsync from "../utils/tryCatchwrapper.js";

export const createShortUrl = wrapAsync(async (req, res) => {
  const data = req.body;
  let shortUrl;
  if (!data.url) {
    // Use your custom error here
    throw (new BadRequestError("URL is required"));
    //we know this err kabbati custom class ki pampisthunam
  }

  // Validate URL format
  try {
    new URL(data.url);
  } catch {
    throw (new BadRequestError("Invalid URL format"));//we know this err kabbati custom class ki pampisthunam
  }
  if (req.user) {
    shortUrl = await createShortUrlWithUser(data.url, req.user._id, data.slug);
  } else {
    shortUrl = await createShortUrlWithoutUser(data.url);
  }

  return res.status(201).json({ shortUrl: process.env.APP_URL + shortUrl });

});

// controller has catch and next --- serivce lo error ochi throw chesina or dao lo error ochina controller lo catch undhi kabbati catch chesi next ki aka errorhandler ki call chesthundhi inside as this is general general code run avthundhi annamata!