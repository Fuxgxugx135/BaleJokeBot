const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());

// 🔑 توکن رباتت رو اینجا بذار
const TOKEN = "توکن_ربات_تو_اینجا";
const API_URL = `https://tapi.bale.ai/bot${TOKEN}/sendMessage`;

// لیست جوک‌ها
const jokes = [
  "یه روز یه پروفسور به شاگرداش گفت: هیچ‌وقت اشتباه نکنید. شاگردا گفتن: چشم استاد، همین الان اولین اشتباهتونو کردی 😂",
  "رفتم دکتر گفتم حالم بده، گفت چی خوردی؟ گفتم نون. گفت خب دیگه نخور! 🤦‍♀️",
  "یه بنده خدایی می‌خواست بره کوه‌نوردی... وسط راه کوه افتاد پایین، گفت: ای بابا، خواستم برم بالا افتادم پایین 😅"
];

// وقتی بله پیامی فرستاد به ربات
app.post("/webhook", async (req, res) => {
  const message = req.body.message;
  if (!message) return res.sendStatus(200);

  const chatId = message.chat.id;
  const text = message.text;

  if (text === "/joke") {
    // انتخاب تصادفی جوک
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    await axios.post(API_URL, {
      chat_id: chatId,
      text: randomJoke
    });
  } else {
    await axios.post(API_URL, {
      chat_id: chatId,
      text: "سلام! برای گرفتن جوک دستور /joke رو بفرست 😉"
    });
  }

  res.sendStatus(200);
});

// اجرای سرور
app.listen(3000, () => {
  console.log("Bot is running on port 3000 🚀");
});