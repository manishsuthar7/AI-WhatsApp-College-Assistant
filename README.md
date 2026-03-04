# 🎓 AI WhatsApp College Assistant

An AI-powered WhatsApp bot that helps college students stay on top of their academics. Track assignments, get exam reminders, and solve doubts — all from WhatsApp!

---

## ✨ Features

- 📝 **Assignment Tracking** — Add assignments with deadlines and get reminded the day before they're due.
- 📅 **Exam Scheduling** — Track upcoming exams and receive alerts 7 days before and the day before the exam.
- 🧠 **AI Doubt Solver** — Ask any academic question and get a clear, concise answer powered by OpenAI GPT-4o Mini.
- 💬 **Interactive Menu** — User-friendly button-based menu triggered by saying "Hi" or "Hello".
- ⏰ **Daily Automated Reminders** — Scheduler runs every day at 8:00 AM to send proactive notifications.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js** | Webhook server |
| **Meta WhatsApp Cloud API** | WhatsApp messaging |
| **OpenAI API (GPT-4o Mini)** | AI doubt solving |
| **SQLite3** | Local database for assignments & exams |
| **node-cron** | Daily scheduling |
| **dotenv** | Environment variable management |

---

## 📁 Project Structure

```
AI WhatsApp College Assistant/
├── server.js        # Express server & webhook handler
├── commands.js      # Message handling & multi-step conversation flows
├── whatsapp.js      # WhatsApp API (send text & interactive messages)
├── ai.js            # OpenAI integration for doubt solving
├── db.js            # SQLite database setup (users, assignments, exams)
├── scheduler.js     # Daily cron job for automated reminders
├── .env             # Your secret credentials (not committed)
├── .env.example     # Template for environment variables
└── package.json     # Project dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Meta Developer Account](https://developers.facebook.com/) with a WhatsApp Business App
- An [OpenAI API Key](https://platform.openai.com/api-keys)
- A public HTTPS URL for your webhook (e.g., via [ngrok](https://ngrok.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/manishsuthar7/AI-WhatsApp-College-Assistant.git
cd AI-WhatsApp-College-Assistant
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Meta WhatsApp API Credentials
WEBHOOK_VERIFY_TOKEN=your_custom_verify_token
WHATSAPP_TOKEN=your_whatsapp_access_token
PHONE_NUMBER_ID=your_phone_number_id

# OpenAI Key for AI Doubt Solving
OPENAI_API_KEY=your_openai_api_key
```

| Variable | Where to Get It |
|---|---|
| `WEBHOOK_VERIFY_TOKEN` | Create any secure string (e.g., `my_secure_token_123`) |
| `WHATSAPP_TOKEN` | Meta Developer Dashboard → WhatsApp → API Setup → Temporary Token |
| `PHONE_NUMBER_ID` | Meta Developer Dashboard → WhatsApp → API Setup → Phone Number ID |
| `OPENAI_API_KEY` | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |

### 4. Start the Server

```bash
node server.js
```

The server will start on `http://localhost:3000`.

### 5. Expose with ngrok (for local development)

```bash
ngrok http 3000
```

Copy the HTTPS URL (e.g., `https://abc123.ngrok-free.app`) and set it as your webhook URL in the Meta Developer Dashboard.

**Webhook URL:** `https://your-ngrok-url.ngrok-free.app/webhook`

---

## 💬 Usage

Send a message to your WhatsApp Business number:

| Message / Action | Response |
|---|---|
| `Hi` or `Hello` | Shows the interactive menu with 3 buttons |
| **Add Assignment 📝** (button) | Guided flow to add an assignment with a deadline |
| **Add Exam ⏰** (button) | Guided flow to schedule an exam |
| **Ask a Doubt 🧠** (button) | Enter a question; AI responds with a clear explanation |
| `!assignments` | Lists all your upcoming assignments |
| `!exams` | Lists all your upcoming exams |
| Any other text | Answered directly by the AI assistant |

### Automated Reminders (sent daily at 8:00 AM)

- **⚠️ Assignment due tomorrow** — Sent 1 day before deadline
- **⏳ Exam in one week** — Sent 7 days before exam date
- **🚨 Exam tomorrow** — Sent 1 day before exam

---

## 🗄️ Database Schema

The app uses a local SQLite database (`college_assistant.db`):

```sql
-- Stores registered users
CREATE TABLE users (
  phone TEXT PRIMARY KEY,
  name  TEXT
);

-- Stores assignments
CREATE TABLE assignments (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  phone    TEXT,
  subject  TEXT,
  deadline DATE
);

-- Stores exams
CREATE TABLE exams (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  phone      TEXT,
  subject    TEXT,
  exam_date  DATE
);
```

---

## 📌 Notes

- The WhatsApp token from the Meta Developer Dashboard is a **temporary token** that expires every 24 hours. For production, generate a **permanent token** using a System User.
- In development (without credentials set), the bot will log messages to the console instead of sending them via WhatsApp.

---

## 📄 License

This project is licensed under the **webtechpoint License**.
