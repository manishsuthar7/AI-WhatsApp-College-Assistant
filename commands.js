const db = require('./db');
const { sendTextMessage, sendInteractiveMenu } = require('./whatsapp');
const { askDoubt } = require('./ai');

// In-memory state tracking to handle multi-step flows
const userStates = {}; // e.g., { '123456789': { step: 'awaiting_assignment_subject' } }

async function handleMessage(userPhone, messageText) {
    const text = messageText.trim();
    const lowerText = text.toLowerCase();

    // Check if user is in a state
    const state = userStates[userPhone];
    if (state) {
        if (state.step === 'awaiting_assignment_subject') {
            state.subject = text;
            state.step = 'awaiting_assignment_date';
            await sendTextMessage(userPhone, "Got it! What is the deadline? (Format: YYYY-MM-DD)");
            return;
        } else if (state.step === 'awaiting_assignment_date') {
            db.run("INSERT INTO assignments (phone, subject, deadline) VALUES (?, ?, ?)", [userPhone, state.subject, text], async (err) => {
                if (err) {
                    await sendTextMessage(userPhone, "Failed to save assignment.");
                } else {
                    await sendTextMessage(userPhone, `✅ Saved! I will remind you about ${state.subject} due on ${text}.`);
                }
                delete userStates[userPhone]; // clear state
            });
            return;
        } else if (state.step === 'awaiting_exam_subject') {
            state.subject = text;
            state.step = 'awaiting_exam_date';
            await sendTextMessage(userPhone, "Got it! What is the exam date? (Format: YYYY-MM-DD)");
            return;
        } else if (state.step === 'awaiting_exam_date') {
            db.run("INSERT INTO exams (phone, subject, exam_date) VALUES (?, ?, ?)", [userPhone, state.subject, text], async (err) => {
                if (err) {
                    await sendTextMessage(userPhone, "Failed to save exam.");
                } else {
                    await sendTextMessage(userPhone, `✅ Saved! Your exam for ${state.subject} is scheduled for ${text}.`);
                }
                delete userStates[userPhone]; // clear state
            });
            return;
        } else if (state.step === 'awaiting_doubt') {
            await sendTextMessage(userPhone, "Thinking... 🧠");
            const answer = await askDoubt(text);
            await sendTextMessage(userPhone, answer);
            delete userStates[userPhone];
            return;
        }
    }

    // Regular commands
    if (lowerText === 'hi' || lowerText === 'hello') {
        await sendInteractiveMenu(userPhone);
    } else if (lowerText.startsWith('!exams')) {
        db.all("SELECT * FROM exams WHERE phone = ? ORDER BY exam_date ASC", [userPhone], async (err, rows) => {
            if (err || rows.length === 0) {
                await sendTextMessage(userPhone, "You don't have any upcoming exams! 🎉");
            } else {
                let msg = "📅 Your Upcoming Exams:\n";
                rows.forEach(r => {
                    msg += `- ${r.subject} on ${r.exam_date}\n`;
                });
                await sendTextMessage(userPhone, msg);
            }
        });
    } else if (lowerText.startsWith('!assignments')) {
        db.all("SELECT * FROM assignments WHERE phone = ? ORDER BY deadline ASC", [userPhone], async (err, rows) => {
            if (err || rows.length === 0) {
                await sendTextMessage(userPhone, "You don't have any upcoming assignments! 🎉");
            } else {
                let msg = "📝 Your Upcoming Assignments:\n";
                rows.forEach(r => {
                    msg += `- ${r.subject} due on ${r.deadline}\n`;
                });
                await sendTextMessage(userPhone, msg);
            }
        });
    } else {
        // Fallback or generic AI chat
        const answer = await askDoubt(text);
        await sendTextMessage(userPhone, answer);
    }
}

async function handleInteractiveRow(userPhone, buttonId) {
    if (buttonId === 'add_assignment') {
        userStates[userPhone] = { step: 'awaiting_assignment_subject' };
        await sendTextMessage(userPhone, "Let's add an assignment! What's the subject or name of the assignment?");
    } else if (buttonId === 'add_exam') {
        userStates[userPhone] = { step: 'awaiting_exam_subject' };
        await sendTextMessage(userPhone, "Let's add an exam! What subject is the exam for?");
    } else if (buttonId === 'ask_doubt') {
        userStates[userPhone] = { step: 'awaiting_doubt' };
        await sendTextMessage(userPhone, "Sure, what's your question? I'll do my best to explain it like a true college tutor.");
    }
}

module.exports = {
    handleMessage,
    handleInteractiveRow
};
