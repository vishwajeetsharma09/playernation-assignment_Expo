# PlayerNation Match Reporter – Technical Write-Up

## Overview

The goal of this project was to transform raw football match event data into human-readable match reports that players and coaches can easily understand.

The primary challenge was not displaying data in a mobile application, but designing a pipeline that converts thousands of low-level football events into meaningful information that a Large Language Model (LLM) can reason about effectively.

The final solution consists of a React Native mobile application, a Node.js backend, a preprocessing pipeline, and an LLM integration layer.

---

# Architecture

The system follows a client-server architecture.

User → React Native App → Backend API → Data Processing Layer → LLM → Mobile UI

### Components

### Mobile Application

Built using:

- React Native
- Expo
- TypeScript
- React Navigation
- React Query

Responsibilities:

- Display match list
- Trigger report generation
- Display generated report
- Handle loading and error states

### Backend

Built using:

- Node.js
- Express
- TypeScript

Responsibilities:

- Load FIFA World Cup dataset
- Process match events
- Generate structured match summaries
- Communicate with LLM
- Return report data to mobile application

### LLM Layer

The application uses Groq-hosted Llama models.

The backend sends structured match information rather than raw event logs, improving output quality and reducing token usage.

---

# Data Preprocessing Approach

Raw event datasets contain thousands of events such as:

- Passes
- Duels
- Fouls
- Shots
- Cards
- Goals

Sending raw event data directly to an LLM would be inefficient and would produce inconsistent results.

Instead, a preprocessing pipeline was implemented.

The pipeline extracts:

### Match Statistics

- Goals
- Shots
- Shots on Target
- Cards
- Fouls
- Possession Estimates

### Key Moments

Examples:

- Opening goal
- Equalizer
- Winning goal
- Late goals
- Red cards

### Standout Players

Calculated using:

- Goals
- Assists
- Shots
- Successful actions

### Match Narrative Signals

Examples:

- Comebacks
- Momentum shifts
- Dominant halves
- Defensive resilience

The output is transformed into a compact structured JSON object which is sent to the LLM.

---

# Prompt Design

The prompt was designed to force the model into a consistent structure.

The model is instructed to act as a football analyst and generate:

1. Match Summary
2. Key Moments
3. Standout Players
4. Tactical Analysis
5. Coaching Insights

Example prompt structure:

"You are an elite football analyst. Using the provided structured match data, generate a professional match report. Focus on tactical insights, key moments, and player performances."

This approach produced more reliable results than sending raw event data.

---

# Error Handling

Several failure scenarios were considered:

### Network Failures

Mobile application displays user-friendly error messages.

### LLM Failures

Backend returns fallback responses when generation fails.

### Invalid Match IDs

API validates requested matches and returns appropriate errors.

### Loading States

The mobile application shows loading indicators during report generation.

---

# Architecture Tradeoffs

## Backend Processing vs Client Processing

Chosen: Backend Processing

Advantages:

- Keeps mobile app lightweight
- Easier debugging
- Centralized logic
- Better scalability

Tradeoff:

- Additional API latency

---

## Hosted LLM vs Local Model

Chosen: Groq Hosted LLM

Advantages:

- Fast inference
- No infrastructure management
- Free tier available

Tradeoff:

- External dependency

---

## Expo vs Bare React Native

Chosen: Expo

Advantages:

- Faster development
- Easier APK generation
- Reduced native complexity

Tradeoff:

- Less control over native modules

---

# Future Improvements

If additional time were available:

- Expected Goals (xG) calculations
- Report caching
- Team logos and branding
- Dark mode
- Historical player analysis
- Match comparison reports
- Multi-language support

---

# Known Limitations

- Possession is estimated from event data rather than official tracking data.
- Tactical analysis depends on LLM interpretation.
- Advanced football metrics such as xG were not implemented.
- Free-tier LLMs may occasionally generate inconsistent outputs.

---

# Conclusion

The final solution successfully transforms raw football event data into structured match intelligence and generates readable match reports through an LLM-powered pipeline. The architecture prioritizes simplicity, reliability, and practical delivery while remaining extensible for future enhancements.
