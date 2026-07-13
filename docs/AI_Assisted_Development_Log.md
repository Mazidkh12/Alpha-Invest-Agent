# AI-Assisted Development Log

## AI Investment Research Agent

### Purpose

This document summarizes the AI-assisted engineering process followed
during development. It emphasizes problem-solving, debugging,
architectural decisions, and iterative improvements.

## 1. Problem Definition

Goal: Build an AI-powered investment research application that accepts a
company name, fetches live financial data, analyzes it with an LLM, and
produces an investment recommendation.

**Technology choices** - Next.js + React + TypeScript - Next.js API
Routes - Finnhub API - Groq (Llama 3.3)

Reasoning: A modular architecture allows independent testing and
replacement of components.

## 2. Financial Data Integration

The work was divided into reusable functions: 1. Resolve company symbol.
2. Fetch profile. 3. Fetch quote. 4. Fetch financial metrics. 5. Fetch
recent news.

This reduced complexity and improved maintainability.

## 3. Prompt Engineering

Instead of requesting free-form text, the LLM was instructed to return
strict JSON containing: - Recommendation - Confidence - Summary -
Strengths - Risks - Reasoning

This simplified parsing and reduced hallucinations.

## 4. Systematic Debugging

Issues encountered: - Missing environment variables - API key
validation - Symbol lookup failures - Model deprecation - API quota
limitations - Frontend/backend response mismatch

Approach: - Validate one layer at a time. - Verify Finnhub before AI. -
Verify prompt before parsing. - Verify API response before UI rendering.

## 5. LLM Migration

Gemini quota limitations prevented reliable execution.

Decision: Replace only the LLM integration layer while preserving: -
Prompt generation - Finnhub integration - API routes - UI

Groq (Llama 3.3) was integrated with minimal architectural changes.

## 6. Business Logic

Deterministic calculations were added: - Investment Score - Risk Level

Metrics: - ROE - Revenue Growth - Gross Margin - Debt-to-Equity - P/E
Ratio

The LLM is responsible for qualitative reasoning while deterministic
logic produces repeatable scores.

## 7. UI Enhancements

Added: - AI Summary - Investment Score - Confidence Meter - Risk Badge -
Financial Metrics - Stock Snapshot - Strengths & Risks - Latest News

## Engineering Principles

-   Separation of Concerns
-   Modular Design
-   Type Safety
-   Error Handling
-   Explainable AI
-   Deterministic Business Logic

## Lessons Learned

-   Keep AI responsible for reasoning, not factual financial values.
-   Validate external APIs independently.
-   Prefer structured JSON over free-form output.
-   Design replaceable integrations.

## Final Result

The application delivers: - Live financial analysis - AI
recommendations - Executive summaries - Investment scoring - Risk
assessment - Responsive dashboard

The project was developed iteratively with continuous debugging,
testing, and refinement.
