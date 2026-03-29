const Hypixel = require('hypixel-api-reborn');
require('dotenv').config();

const hypixel = new Hypixel.Client(process.env.API_KEY);

async function getRank(username) {
    try {
        const player = await hypixel.getPlayer(username);
        return player.rank;
    } catch (error) {
        console.error('Error fetching player:', error.message);
    }
}
