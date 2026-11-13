const TelegramBot = require('node-telegram-bot-api');

// Validate that the token exists before starting
if (!process.env.TELEGRAM_BOT_TOKEN) {
  console.error("❌ ERROR: TELEGRAM_BOT_TOKEN is missing in your .env file!");
  process.exit(1);
}

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, {
  polling: {
    interval: 3000, // Check every 3 seconds
    autoStart: true,
    params: { timeout: 10 }
  },
  request: {
    agentOptions: {
      keepAlive: true,
      family: 4 // Forces IPv4 to prevent "socket hang up" errors
    }
  }
});

// Handle Polling Errors gracefully (prevents crashes)
bot.on('polling_error', (error) => {
  console.error('⚠️ Telegram Polling Error:', error.message);
});

// Escape Markdown special chars to prevent injection
function esc(str) {
  if (str === undefined || str === null) return '';
  return String(str).replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&');
}

function safeSend(chatId, text, options) {
  return bot.sendMessage(chatId, text, options);
}

module.exports = { bot, esc, safeSend };