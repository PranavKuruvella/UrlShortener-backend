import express from 'express'
import { registerUser, loginUser, getCurrUser } from "../controllers/auth.controller.js"
import { authMiddleware } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.post("/register", registerUser)
router.post('/login', loginUser)
router.get("/me", authMiddleware, getCurrUser)

export default router