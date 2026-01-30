// Vercel Serverless Function - Twitch OAuth Token Proxy
export default async function handler(req, res) {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Only allow POST
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }

    try {
        // Get credentials from query params (as sent by frontend)
        const { client_id, client_secret, grant_type } = req.query;

        if (!client_id || !client_secret || !grant_type) {
            res.status(400).json({ error: 'Missing required parameters' });
            return;
        }

        // Make request to Twitch OAuth
        const twitchUrl = `https://id.twitch.tv/oauth2/token?client_id=${client_id}&client_secret=${client_secret}&grant_type=${grant_type}`;

        const response = await fetch(twitchUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Twitch API error: ${response.status}`);
        }

        const data = await response.json();

        // Return the token data
        res.status(200).json(data);
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ error: error.message });
    }
}
