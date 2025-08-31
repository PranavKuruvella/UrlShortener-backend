import express from 'express';
import { nanoid } from 'nanoid';
import dotenv from 'dotenv';
import cors from 'cors';
import shortUrlSchema from './src/models/shortUrl.model.js'; //shorturl schema -- to save into db
import connectDb from './src/config/mongo.config.js'; //build connection to db
import shortUrl from './src/routes/shortUrl.route.js'; //post route to save into db
import authRoute from './src/routes/auth.route.js'; 
import redirectUrl from './src/routes/redirectUrl.route.js'
import { errorHandler } from './src/utils/errorHandler.js';
import cookieParser from 'cookie-parser';
import { attachUser } from './src/utils/attachUser.js'; //check why this file is been used as middleware
import UserRoute from './src/routes/user.route.js';

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors({
  origin:'http://localhost:5173',
  credentials:true
})); //form anedhi react lo undhi which is loca.....5... but local...3000 ki manam req pampiyali but by default express doesnt allow it so we use cors! simple
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use(cookieParser())

const PORT = process.env.PORT || 3000;
connectDb();
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

//middleware
app.use(attachUser)

//Create short URL
app.use('/api/auth',authRoute); //authentication kosam
app.use('/api/user',UserRoute); 
app.use('/api/create',shortUrl); //sends post req to save into db

//redirect url - make it more specific to avoid conflicts
app.use("/",redirectUrl)





//errorhandling
app.use(errorHandler)