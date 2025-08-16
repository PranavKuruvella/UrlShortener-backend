import express from 'express';
import { nanoid } from 'nanoid';
import dotenv from 'dotenv';
import cors from 'cors';
import shortUrlSchema from './src/models/shotUrl.model.js';
import connectDb from './src/config/mongo.config.js';

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

const PORT = process.env.PORT || 3000;
connectDb();
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

//Create short URL
app.post('/api/create', async (req, res) => {
  try {

    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // ✅ Validate URL format
    try {
      new URL(url); // Throws if invalid
    } catch (error) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // ✅ Create short URL
    const shortUrl = nanoid(7);

    const newUrl = new shortUrlSchema({
      full_url: url,
      short_url: shortUrl,
    });

    await newUrl.save();

    return res.status(201).json({
      shortUrl: shortUrl,
      fullUrl: url,
      message: 'Short URL created successfully',
    });
  } catch (error) {
    console.error('Error creating short URL:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

//redirect url
app.get("/:id",async(req,res)=>{
  const {id} = req.params
  const url = await shortUrlSchema.findOne({short_url:id})
  if(url){
    res.redirect(url.full_url)

  }else{
    res.status(404).send("not found")
  }
})