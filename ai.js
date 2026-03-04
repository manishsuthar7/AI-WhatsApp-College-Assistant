const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function askDoubt(question) {
    if (!process.env.OPENAI_API_KEY) {
        return "I am an AI assistant, but my OpenAI API key is missing. Please configure it in .env!";
    }
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a concise, helpful college assistant. Explain concepts clearly and simply, directly tailored to college students." },
                { role: "user", content: question }
            ],
            max_tokens: 300
        });

        return response.choices[0].message.content;
    } catch (err) {
        console.error("Error connecting to OpenAI:", err);
        return "Sorry, I am having trouble connecting to my AI brain right now.";
    }
}

module.exports = {
    askDoubt
};
