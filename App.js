import React from 'react';

function App() {
  const handleSubmit = () => {
    const message = `🛒 Нове замовлення з сайту ТД СЛОН\n\nІм'я: Іван\nТелефон: +380971234567\nАдреса: Одеса\nКоментар: Хочу доставку у суботу\nТовари: Змішувач Grohe - 2шт\nСума: 5 000 грн`;
    fetch(`https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: '<YOUR_CHAT_ID>',
        text: message
      })
    });
  };

  return (
    <div>
      <h1>Торговий дім СЛОН</h1>
      <p>Ваш інтернет-магазин сантехніки та плитки</p>
      <button onClick={handleSubmit}>Відправити тестове замовлення</button>
    </div>
  );
}

export default App;
