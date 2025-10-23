// Example POST body: { "content": "Hello from my extension!" }
export default async (req, res) => {
  const { channelId } = req.query;
  const { content } = req.body;

  if (!channelId || !content) {
    return res.status(400).json({ error: 'channelId and content are required' });
  }

  try {
    const response = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bot ${process.env.BOT_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content })
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.message || 'Failed to send message' });
    }

    const message = await response.json();
    return res.status(200).json(message);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
};