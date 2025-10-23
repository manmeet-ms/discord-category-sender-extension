// Example: /api/guilds/123456789012345678/channels
export default async (req, res) => {
  const { guildId } = req.query; // or req.params if using route params

  if (!guildId) {
    return res.status(400).json({ error: 'guildId is required' });
  }

  try {
    const response = await fetch(`https://discord.com/api/v10/guilds/${guildId}/channels`, {
      method: 'GET',
      headers: {
        'Authorization': `Bot ${process.env.BOT_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.message || 'Failed to fetch channels' });
    }

    const channels = await response.json();
    // Optional: filter only text channels
    const textChannels = channels.filter(c => c.type === 0); // type 0 = GUILD_TEXT

    return res.status(200).json(textChannels);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
};