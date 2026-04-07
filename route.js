import { chatting } from "./chatbot.js"
import express from "express"
const router=express.Router()

router.post('/message',chatting)


export default router