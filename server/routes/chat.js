const express = require('express');
const router = express.Router();
const chatService = require('../services/chatService');

// Get chat history
router.get('/history', (req, res) => {
    try {
        const history = [];  // TODO: Implement actual history storage
        res.json({ history });
    } catch (error) {
        console.error('Error getting chat history:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Post new message
router.post('/', async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const lang = req.headers['accept-language']?.includes('vi') ? 'vi' : 'en';
        const response = await chatService.processMessage(message, lang);
        
        res.json({ reply: response });
    } catch (error) {
        console.error('Error processing message:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Clear chat history
router.delete('/history', (req, res) => {
    try {
        // TODO: Implement actual history clearing
        res.json({ success: true });
    } catch (error) {
        console.error('Error clearing chat history:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;