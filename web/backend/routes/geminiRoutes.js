import express from 'express'
import getChatBotResponse from '../controllers/chatbotController.js'

const router = express.Router();

router.post('/ai-chat-bot', getChatBotResponse);

export default router;