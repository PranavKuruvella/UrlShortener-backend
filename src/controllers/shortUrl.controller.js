import express from "express";
import { createShortUrlWithoutUser } from "../services/shortUrl.service.js";
import {BadRequestError} from '../utils/errorHandler.js'

export const createShortUrl = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url) {
      // Use your custom error here
      return next(new BadRequestError("URL is required"));
      //we know this err kabbati custom class ki pampisthunam
    }

    // Validate URL format
    try {
      new URL(url);
    } catch {
      return next(new BadRequestError("Invalid URL format"));//we know this err kabbati custom class ki pampisthunam
    }

    const shortUrl = await createShortUrlWithoutUser(url);

    return res.status(201).send(process.env.APP_URL + shortUrl);
  } catch (error) {
    next(error);//we cant say yekada err osthundhi so general err ki pampisthunam!
  }
};

// controller has catch and next --- serivce lo error ochi throw chesina or dao lo error ochina controller lo catch undhi kabbati catch chesi next ki aka errorhandler ki call chesthundhi inside as this is general general code run avthundhi annamata!