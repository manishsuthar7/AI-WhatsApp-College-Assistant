const axios = require('axios');
require('dotenv').config();

const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;

async function sendTextMessage(to, text) {
    if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
        console.log(`[Mock WhatsApp] To: ${to} | Message: ${text}`);
        return;
    }

    try {
        await axios({
            method: 'POST',
            url: `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,
            headers: {
                'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
                'Content-Type': 'application/json'
            },
            data: {
                messaging_product: 'whatsapp',
                to: to,
                type: 'text',
                text: { body: text }
            }
        });
    } catch (err) {
        console.error("Error sending WhatsApp message:");
        if (err.response && err.response.data) {
            console.error(err.response.data);
        } else {
            console.error(err.message);
        }
    }
}

async function sendInteractiveMenu(to) {
    if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
        console.log(`[Mock WhatsApp Menu] To: ${to}`);
        return;
    }
    try {
        await axios({
            method: 'POST',
            url: `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,
            headers: {
                'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
                'Content-Type': 'application/json'
            },
            data: {
                messaging_product: 'whatsapp',
                to: to,
                type: 'interactive',
                interactive: {
                    type: 'button',
                    body: {
                        text: "Welcome to AI College Assistant! 🎓\n\nHow can I help you today?"
                    },
                    action: {
                        buttons: [
                            {
                                type: 'reply',
                                reply: {
                                    id: 'add_assignment',
                                    title: 'Add Assignment 📝'
                                }
                            },
                            {
                                type: 'reply',
                                reply: {
                                    id: 'add_exam',
                                    title: 'Add Exam ⏰'
                                }
                            },
                            {
                                type: 'reply',
                                reply: {
                                    id: 'ask_doubt',
                                    title: 'Ask a Doubt 🧠'
                                }
                            }
                        ]
                    }
                }
            }
        });
    } catch (err) {
        console.error("Error sending WhatsApp interactive message:", err.response ? err.response.data : err.message);
    }
}

module.exports = {
    sendTextMessage,
    sendInteractiveMenu
};
