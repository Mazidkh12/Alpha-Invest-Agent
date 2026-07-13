# AI Investment Research Agent

## Overview

## Source Code Repository
Vercel:
https://alpha-invest-agent.vercel.app/

GitHub:
https://github.com/Mazidkh12/Alpha-Invest-Agent

The AI Investment Research Agent is a web application that helps users analyze publicly traded companies using real-time financial data and AI-generated insights.

The application accepts a company name as input, retrieves financial information from the Finnhub API, and uses a Large Language Model (Groq Llama 3.3) to generate an investment recommendation.

The final report includes:

- Investment Recommendation (INVEST / WATCH / PASS)
- AI-generated Executive Summary
- Confidence Score
- Investment Score
- Risk Level
- Financial Metrics
- Strengths
- Risks
- AI Reasoning
- Latest Company News
- Stock Snapshot

The goal of the project is to demonstrate how traditional financial data can be combined with Generative AI to assist users in making investment decisions.

---

# How to Run

## Prerequisites

- Node.js (v18 or later)
- npm
- Finnhub API Key
- Groq API Key

---

## Installation

Clone the repository

```bash
git clone https://github.com/<your-username>/investment-agent.git
```

Navigate into the project

```bash
cd investment-agent
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a file named

```
.env.local
```

Add the following:

```env
FINNHUB_API_KEY=your_finnhub_api_key

GROQ_API_KEY=your_groq_api_key
```

---

## Run

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# How It Works

## Overall Workflow

```
                User
                  │
                  ▼
        Enter Company Name
                  │
                  ▼
        Next.js Frontend
                  │
                  ▼
      /api/research API Route
                  │
                  ▼
        Research Agent
          │            │
          │            │
          ▼            ▼
     Finnhub API     Groq LLM
          │            │
          ▼            ▼
 Financial Data    AI Analysis
          │            │
          └──────┬─────┘
                 ▼
        Investment Report
                 │
                 ▼
         Dashboard UI
```

---

## Architecture

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

Responsible for:

- Search interface
- Loading animations
- Displaying the investment report
- Managing search history

---

### Backend

Built using Next.js API Routes.

Responsibilities:

- Receive company name
- Retrieve company symbol
- Fetch financial data from Finnhub
- Generate AI prompt
- Send prompt to Groq
- Parse AI response
- Calculate Investment Score
- Calculate Risk Level
- Return final structured JSON

---

### AI Layer

The project uses:

**Groq API**
with

**Llama 3.3 70B Versatile**

The model receives:

- Company profile
- Market data
- Financial metrics
- Latest news

It returns:

- Executive Summary
- Recommendation
- Confidence
- Strengths
- Risks
- Reasoning

---

### Financial Data Source

Finnhub API provides:

- Company Profile
- Quote
- Financial Metrics
- Market Capitalization
- Revenue Growth
- Gross Margin
- Debt to Equity
- Latest News

---

# Key Decisions & Trade-offs

## Why Finnhub?

Finnhub provides reliable financial market data with a simple REST API.

It offers:

- Financial metrics
- Quotes
- Company profiles
- News

without requiring multiple APIs.

---

## Why Groq?

Initially, Google Gemini API was used.

During development the project encountered API quota restrictions.

To ensure a working production demo, the AI layer was migrated to Groq using the Llama 3.3 model.

This required minimal code changes while maintaining the same architecture.

---

## Why calculate Investment Score ourselves?

Instead of asking the LLM to generate a score, the score is calculated using deterministic business rules.

Metrics used include:

- ROE
- Revenue Growth
- Gross Margin
- Debt-to-Equity
- P/E Ratio

Advantages:

- Consistent
- Explainable
- Repeatable
- Not dependent on AI randomness

---

## Why use AI only for reasoning?

Numerical financial values should come from trusted financial APIs.

AI is better suited for:

- Summarization
- Reasoning
- Recommendation
- Risk explanation

This separation improves reliability.

---

## Trade-offs

Due to assignment time constraints, the following were intentionally excluded:

- User authentication
- Portfolio management
- Database persistence
- Historical price charts
- Company comparison
- PDF export
- Deployment

The focus was placed on building a complete AI-powered investment analysis pipeline.

---

# Example Runs

---

## Example 1

### Company

Apple Inc.

### Recommendation

INVEST

### Confidence

85%

### Investment Score

100 / 100

### Risk

LOW

### Summary

Apple demonstrates strong profitability, healthy revenue growth, and an excellent ecosystem. While valuation is relatively high, long-term fundamentals remain strong.

---

## Example 2

### Company

NVIDIA Corporation

### Recommendation

INVEST

### Confidence

85%

### Investment Score

100 / 100

### Risk

LOW

### Summary

NVIDIA continues to dominate the AI semiconductor industry with exceptional revenue growth, high margins, and strong profitability.

---

## Example 3

### Company

Tesla

### Recommendation

WATCH

### Confidence

78%

### Investment Score

80 / 100

### Risk

MEDIUM

### Summary

Tesla has significant long-term growth potential but faces valuation concerns and increasing competition within the EV market.

---

# What I Would Improve With More Time

If additional development time were available, I would add:

- Portfolio Management
- Company Comparison
- Historical Stock Charts
- News Sentiment Analysis
- AI Chat Assistant
- Watchlist
- PDF Report Generation
- Authentication
- Database Persistence
- Cloud Deployment
- Unit & Integration Tests
- Caching API responses
- Streaming AI responses

---

# LLM Development Log (Bonus)

This project was developed using an iterative AI-assisted workflow.

AI assistance was used for:

- Designing the application architecture
- Improving prompt engineering
- Debugging API integration
- TypeScript interface refinement
- Error handling
- UI enhancements
- Refactoring
- Performance improvements

The development process involved multiple iterations where prompts were refined based on runtime feedback until the application produced reliable investment reports.

### Technologies Used During Development

- ChatGPT (OpenAI)
- Groq Llama 3.3
- Finnhub API Documentation
- Next.js Documentation

### Development Workflow

1. Designed project architecture.
2. Built Finnhub integration.
3. Implemented AI prompt generation.
4. Integrated LLM.
5. Parsed structured JSON.
6. Added investment scoring.
7. Added risk assessment.
8. Designed dashboard.
9. Tested using multiple companies.
10. Refined UI and error handling.

---

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

### Backend

- Next.js API Routes

### AI

- Groq
- Llama 3.3 70B

### Financial Data

- Finnhub API

---

# Author

**Mazid Khan**

Technical Assignment Submission

AI Investment Research Agent

2026