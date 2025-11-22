const { tiktokdl } = require('tiktokdl');

async function tiktok(url) {
    try {
        const data = await tiktokdl(url);
        return data;
    } catch (error) {
        throw new Error('Error fetching TikTok data: ' + error.message);
    }
}

module.exports = tiktok;
