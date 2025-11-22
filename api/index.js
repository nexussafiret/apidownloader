const express = require('express');
const cors = require('cors');
const tiktok = require('../utils/tiktok');
const instagram = require('../utils/instagram');
const { checkApiKey, VALID_API_KEY } = require('../utils/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        status: true,
        message: 'Social Media Downloader API is running',
        author: 'Anonmyous',
        apikey: VALID_API_KEY, // Showing the API Key as requested
        endpoints: {
            tiktok: `/api/tiktok?url=YOUR_URL&apikey=${VALID_API_KEY}`,
            instagram: `/api/ig?url=YOUR_URL&apikey=${VALID_API_KEY}`
        }
    });
});

app.get('/api/tiktok', checkApiKey, async (req, res) => {
    const { url } = req.query;
    if (!url) {
        return res.status(400).json({ status: false, message: 'URL parameter is required' });
    }
    try {
        const data = await tiktok(url);
        res.json({ status: true, result: data });
    } catch (error) {
        res.status(500).json({ status: false, message: 'Failed to download TikTok video', error: error.message });
    }
});

app.get('/api/ig', checkApiKey, async (req, res) => {
    const { url } = req.query;
    if (!url) {
        return res.status(400).json({ status: false, message: 'URL parameter is required' });
    }
    try {
        const data = await instagram(url);
        res.json({ status: true, result: data });
    } catch (error) {
        res.status(500).json({ status: false, message: 'Failed to download Instagram content', error: error.message });
    }
});

// For local development
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
