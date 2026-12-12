const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'Rabinkoirala.aternos.me',
    port: 63546,
    username: 'AternosBot',
    version: '26.1' // Connects to your 26.3 server via ViaBackwards
  });

  bot.on('spawn', () => {
    console.log('Bot joined the server!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 15000);
  });
  bot.on('kicked', (reason) => console.log('Kicked for:', reason));
  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Error:', err));
}

createBot();
