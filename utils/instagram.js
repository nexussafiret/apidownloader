const instagramDl = require('instagram-url-direct');

async function instagram(url) {
    try {
        const data = await instagramDl(url);
        return data;
    } catch (error) {
        throw new Error('Error fetching Instagram data: ' + error.message);
    }
}

module.exports = instagram;
