const cron = require('node-cron');
const db = require('./db');
const { sendTextMessage } = require('./whatsapp');

// Helper to get formatted date
function getFormattedDate(daysToAdd = 0) {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    return date.toISOString().split('T')[0];
}

// Run every day at 8:00 AM
cron.schedule('0 8 * * *', () => {
    console.log("Running daily scheduler checks...");
    const tomorrow = getFormattedDate(1);

    // Check assignments due tomorrow
    db.all("SELECT * FROM assignments WHERE deadline = ?", [tomorrow], (err, rows) => {
        if (!err && rows) {
            rows.forEach(async row => {
                await sendTextMessage(row.phone, `⚠️ Reminder: Your assignment for *${row.subject}* is due tomorrow (${tomorrow})!`);
            });
        }
    });

    // Check exams coming up in 7 days
    const nextWeek = getFormattedDate(7);
    db.all("SELECT * FROM exams WHERE exam_date = ?", [nextWeek], (err, rows) => {
        if (!err && rows) {
            rows.forEach(async row => {
                await sendTextMessage(row.phone, `⏳ Exam Alert: Your *${row.subject}* exam is in exactly one week! Time to study!`);
            });
        }
    });

    // Check exams coming up tomorrow
    db.all("SELECT * FROM exams WHERE exam_date = ?", [tomorrow], (err, rows) => {
        if (!err && rows) {
            rows.forEach(async row => {
                await sendTextMessage(row.phone, `🚨 BIG EXAM TOMORROW 🚨: Don't forget your *${row.subject}* exam! Get some sleep tonight!`);
            });
        }
    });
});
