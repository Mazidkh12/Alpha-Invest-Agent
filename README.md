# 🚀 AI Investment Research Agent

An AI-powered investment research platform that analyzes publicly traded companies using real-time financial data and Large Language Models (LLMs). The application provides investment recommendations, financial insights, risk analysis, and AI-generated reasoning to help investors make informed decisions.

---

## 📸 Demo

> Search any publicly traded company (e.g., Apple, NVIDIA, Microsoft, Tesla) to receive an AI-generated investment analysis.

![Demo 1](public/Demo1.png)
![Demo 2](public/Demo2.png)

---

## ✨ Features

- 🔍 Search companies by name
- 📈 Real-time financial data from Finnhub API
- 🤖 AI-generated investment recommendations using Groq Llama 3.3
- 📊 Investment Score (0–100)
- 📝 AI Executive Summary
- ⚠️ Risk Level Assessment
- 💹 Key Financial Metrics
  - P/E Ratio
  - Revenue Growth
  - Gross Margin
  - Debt-to-Equity Ratio
- 📉 Stock Snapshot
  - Current Price
  - 52 Week High
  - 52 Week Low
  - Market Capitalization
- ✅ Strengths & Risks Analysis
- 📰 Latest Company News
- 🎯 Confidence Score
- 📱 Responsive UI

---

# 🛠 Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

### Backend

- Next.js API Routes
- TypeScript

### AI

- Groq API
- Llama 3.3 70B Versatile

### Financial Data

- Finnhub API

---

# 🏗 Architecture

```
User
   │
   ▼
Frontend (Next.js)
   │
   ▼
API Route (/api/research)
   │
   ▼
Research Agent
   │
   ├───────────────► Finnhub API
   │                    │
   │                    ▼
   │             Financial Data
   │
   └───────────────► Groq AI
                        │
                        ▼
              Investment Recommendation
                        │
                        ▼
                 JSON Response
                        │
                        ▼
                   UI Dashboard
```

---

# 📊 Investment Analysis Includes

- Investment Recommendation
  - INVEST
  - WATCH
  - PASS

- Confidence Score

- Investment Score

- AI Summary

- Financial Health

- Stock Snapshot

- Company Strengths

- Investment Risks

- AI Reasoning

- Latest News

---

# 📂 Project Structure

```
investment-agent
│
├── app
│   ├── api
│   ├── components
│   ├── context
│   ├── types
│   └── page.tsx
│
├── lib
│   ├── agent.ts
│   ├── finnhub.ts
│   ├── gemini.ts (Groq Integration)
│   ├── prompt.ts
│   └── research.ts
│
├── types
│   ├── analysis.ts
│   ├── finnhub.ts
│   └── research.ts
│
├── public
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/yourusername/investment-agent.git
```

Navigate into the project

```bash
cd investment-agent
```

Install dependencies

```bash
npm install
```

Create a `.env.local` file

```env
FINNHUB_API_KEY=your_finnhub_api_key

GROQ_API_KEY=your_groq_api_key
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 🔑 Environment Variables

| Variable | Description |
|-----------|-------------|
| `FINNHUB_API_KEY` | Finnhub API Key |
| `GROQ_API_KEY` | Groq API Key |

---

# 🧠 AI Workflow

1. User enters a company name.
2. Company symbol is retrieved from Finnhub.
3. Financial metrics, stock data, profile, and news are fetched.
4. A structured prompt is generated.
5. Groq Llama 3.3 analyzes the data.
6. The AI returns:
   - Investment Recommendation
   - Executive Summary
   - Strengths
   - Risks
   - Confidence
   - Reasoning
7. The backend enriches the response with:
   - Investment Score
   - Risk Level
   - Financial Metrics
8. The dashboard displays the final investment report.

---

# 📈 Financial Metrics Used

- Price-to-Earnings (P/E) Ratio
- Revenue Growth (TTM YoY)
- Gross Margin (TTM)
- Debt-to-Equity Ratio
- Return on Equity (ROE)
- Current Ratio
- Market Capitalization
- Current Stock Price
- 52 Week High
- 52 Week Low

---

# 🎯 Future Improvements

- Portfolio Tracking
- Watchlist
- AI News Sentiment Analysis
- Interactive Charts
- Historical Trend Analysis
- Company Comparison
- PDF Report Export
- User Authentication
- Database Storage
- Email Alerts

---

# 👨‍💻 Author

**Ibrahim Shaikh**

Full Stack Developer

- React
- Next.js
- TypeScript
- Node.js
- AI Integration
- REST APIs

---

# 📜 License

This project was developed as part of a technical assignment for educational and evaluation purposes.