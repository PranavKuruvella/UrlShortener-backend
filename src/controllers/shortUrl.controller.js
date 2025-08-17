import express from "express";
import { createShortUrlWithoutUser } from "../services/shortUrl.service.js";

export const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    // Validate URL format
    try {
      new URL(url); // Throws if invalid
    } catch {
      return res.status(400).json({ error: "Invalid URL format" });
    }

    const shortUrl = await createShortUrlWithoutUser(url);

    return res.status(201).send(process.env.APP_URL + shortUrl);
  } catch (error) {
    console.error("Error creating short URL:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
