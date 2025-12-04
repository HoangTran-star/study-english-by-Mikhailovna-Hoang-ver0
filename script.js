// script.js - handler cơ bản cho chat/news/word-of-day
document.addEventListener('DOMContentLoaded', () => {
  // Simple word of the day
  const wordBox = document.getElementById('wordOfTheDay');
  if (wordBox) {
    wordBox.querySelector('.text-3xl').textContent = 'serendipity';
    wordBox.querySelector('.text-gray-600').textContent = 'A happy accidental discovery.';
  }

  // Chat send button (demo local)
  const sendBtn = document.getElementById('sendChatBtn');
  const chatInput = document.getElementById('chatInput');
  const chatContainer = document.getElementById('chatContainer');
  if (sendBtn && chatInput && chatContainer) {
    sendBtn.addEventListener('click', () => {
      const text = chatInput.value.trim();
      if (!text) return;
      const msg = document.createElement('div');
      msg.textContent = 'You: ' + text;
      msg.className = 'bg-white p-2 rounded mb-2';
      chatContainer.appendChild(msg);
      chatContainer.scrollTop = chatContainer.scrollHeight;
      chatInput.value = '';
      // simple bot reply demo
      setTimeout(() => {
        const bot = document.createElement('div');
        bot.textContent = 'AI: Xin chào! Tôi là nhân vật AI của bạn.';
        bot.className = 'bg-indigo-50 p-2 rounded mb-2';
        chatContainer.appendChild(bot);
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }, 600);
    });
  }

  // Load news demo
  const loadNewsBtn = document.getElementById('loadNewsBtn');
  const newsContainer = document.getElementById('newsContainer');
  if (loadNewsBtn && newsContainer) {
    loadNewsBtn.addEventListener('click', () => {
      newsContainer.innerHTML = '<ul><li>Demo News Item 1</li><li>Demo News Item 2</li></ul>';
    });
  }
});
