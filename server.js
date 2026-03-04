const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const { handleMessage, handleInteractiveRow } = require('./commands');
require('./scheduler'); // Initialize scheduler

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN;

// Webhook Verification (Used just once by Meta to verify your URL)
app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    } else {
        res.sendStatus(400);
    }
});

// Handling incoming WhatsApp messages
app.post('/webhook', async (req, res) => {
    const body = req.body;

    if (body.object) {
        if (
            body.entry &&
            body.entry[0].changes &&
            body.entry[0].changes[0] &&
            body.entry[0].changes[0].value.messages &&
            body.entry[0].changes[0].value.messages[0]
        ) {
            const phoneNumber = body.entry[0].changes[0].value.contacts[0].wa_id;
            const msgObj = body.entry[0].changes[0].value.messages[0];

            if (msgObj.type === 'text') {
                const message = msgObj.text.body;
                console.log(`Received message from ${phoneNumber}: ${message}`);
                await handleMessage(phoneNumber, message);
            } else if (msgObj.type === 'interactive') {
                const interactive = msgObj.interactive;
                if (interactive.type === 'button_reply') {
                    const buttonId = interactive.button_reply.id;
                    await handleInteractiveRow(phoneNumber, buttonId);
                }
            }
        }
        res.sendStatus(200);
    } else {
        res.sendStatus(404);
    }
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
