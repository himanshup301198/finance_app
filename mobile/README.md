# AI Expense Tracker

A full-stack expense tracking app that uses AI to parse natural language input and automatically categorize your spending.

Built with: React Native (Expo) + Node.js + Claude AI

---

## Demo

Type things like:
- `"Spent 850 on lunch at Taj"` → Food & Dining, ₹850, merchant: Taj
- `"Uber to airport 450"` → Transport, ₹450, merchant: Uber
- `"Netflix 649"` → Entertainment, ₹649, merchant: Netflix
- `"electricity bill 2300"` → Bills & Utilities, ₹2300
- `"coffee"` → error (no amount found)

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Mobile   | React Native, Expo, TypeScript      |
| Backend  | Node.js, Express, TypeScript        |
| Database | SQLite (via better-sqlite3)         |
| AI       | Anthropic Claude (claude-haiku)     |

---

## Project Structure

```
ai-expense-tracker/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express app entry point
│   │   ├── routes/expenses.ts    # REST API routes
│   │   ├── services/aiService.ts # Claude AI parsing service
│   │   └── database/db.ts        # SQLite setup + CRUD
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── mobile/
│   ├── App.tsx                   # Main screen (single-screen app)
│   ├── src/
│   │   ├── types/index.ts        # TypeScript interfaces
│   │   └── services/api.ts       # HTTP service layer
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Anthropic API key → [console.anthropic.com](https://console.anthropic.com)

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
npm run dev
```

Server starts on `http://localhost:3000`

Test it:
```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"input":"spent 500 on groceries"}'
```

### Mobile

```bash
cd mobile
npm install
cp .env.example .env
# Set EXPO_PUBLIC_API_URL=http://<your-local-ip>:3000
npm start
```

Scan the QR code with the **Expo Go** app on your phone.

> **Note**: On a physical device, replace `localhost` with your machine's local IP address (e.g. `192.168.1.5`).

---

## API Reference

### `POST /api/expenses`
Add a new expense via natural language.

**Request**
```json
{ "input": "Uber to airport 450" }
```

**Response 201**
```json
{
  "success": true,
  "expense": {
    "id": 1,
    "amount": 450,
    "currency": "INR",
    "category": "Transport",
    "description": "Uber to airport",
    "merchant": "Uber",
    "original_input": "Uber to airport 450",
    "created_at": "2025-01-20T10:30:00Z"
  }
}
```

**Response 400** (unparseable input)
```json
{ "success": false, "error": "Could not parse expense. Please include an amount." }
```

### `GET /api/expenses`
Returns all expenses, newest first.

### `DELETE /api/expenses/:id`
Deletes an expense by ID.

---

## AI System Prompt Design

The core of the app is this system prompt sent to `claude-haiku`:

```
You are an expense parser. Extract expense information from natural language input.

RULES:
1. Extract the amount as a number (no currency symbols)
2. Default currency is INR unless explicitly mentioned
3. Categorize into exactly one of: Food & Dining, Transport, Shopping,
   Entertainment, Bills & Utilities, Health, Travel, Other
4. Description should be a clean summary (not the raw input)
5. Merchant is the company/store name if mentioned, null otherwise

RESPOND ONLY WITH VALID JSON, no other text.
```

**Why this approach**: Constraining output to JSON-only avoids parsing issues. Listing exact category names prevents hallucination. Asking for a "clean summary" as description (not raw input) improves UX.

---

## Supported Categories

| Emoji | Category          | Examples                              |
|-------|-------------------|---------------------------------------|
| 🍔    | Food & Dining     | restaurants, groceries, food delivery |
| 🚗    | Transport         | Uber, taxi, metro, fuel               |
| 🛒    | Shopping          | clothes, electronics, Amazon          |
| 📺    | Entertainment     | Netflix, movies, Spotify              |
| 📄    | Bills & Utilities | electricity, internet, phone bill     |
| 💊    | Health            | doctor, pharmacy, gym                 |
| ✈️    | Travel            | flights, hotels, trips                |
| 📦    | Other             | anything else                         |

---

## Building for Android (APK)

1. Install EAS CLI: `npm install -g eas-cli`
2. Login: `eas login`
3. Configure: `eas build:configure`
4. Build preview APK:
   ```bash
   cd mobile
   eas build --platform android --profile preview
   ```
5. Download APK from the Expo dashboard link provided.

---

## What I'd Add With More Time

- [ ] Expense summary charts (pie chart by category, bar chart by week)
- [ ] Edit expense functionality
- [ ] Date range filtering
- [ ] Export to CSV
- [ ] Monthly budget limits with alerts
- [ ] Offline support with local queue + sync
- [ ] Push notifications for spending milestones
- [ ] Multi-currency auto-conversion

---

## License

MIT — feel free to fork, use, and ship as your own.
