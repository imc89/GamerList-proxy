// Vercel Serverless Function - IGDB API Proxy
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
        // Get headers from the incoming request
        const clientId = req.headers['client-id'];
        const authorization = req.headers['authorization'];

        if (!clientId || !authorization) {
            res.status(400).json({ error: 'Missing required headers: Client-ID and Authorization' });
            return;
        }

        // Get the body (IGDB query)
        const body = req.body;

        // Make request to IGDB API
        const response = await fetch('https://api.igdb.com/v4/games', {
            method: 'POST',
            headers: {
                'Client-ID': clientId,
                'Authorization': authorization,
                'Accept': 'application/json',
                'Content-Type': 'text/plain',
            },
            body: typeof body === 'string' ? body : JSON.stringify(body),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`IGDB API error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();

        // Return the game data
        res.status(200).json(data);
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ error: error.message });
    }
}
