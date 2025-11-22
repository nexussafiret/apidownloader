const crypto = require('crypto');

// Generate a random API key that looks like a standard secret key
const VALID_API_KEY = 'sk-' + crypto.randomBytes(16).toString('hex');

function checkApiKey(req, res, next) {
    const { apikey } = req.query;

    if (!apikey || apikey !== VALID_API_KEY) {
        return res.status(401).json({
            status: false,
            message: 'Invalid or missing API Key. Please provide a valid apikey parameter.'
        });
    }

    next();
}

module.exports = { checkApiKey, VALID_API_KEY };
