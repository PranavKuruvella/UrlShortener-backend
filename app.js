import express from 'express';
import { nanoid } from 'nanoid';
import dotenv from 'dotenv';
import cors from 'cors';
import shortUrlSchema from './src/models/shotUrl.model.js'; //shorturl schema -- to save into db
import connectDb from './src/config/mongo.config.js'; //build connection to db
import shortUrl from './src/routes/shortUrl.route.js'; //post route to save into db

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
app.use('/api/create',shortUrl); //sends post req to save into db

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