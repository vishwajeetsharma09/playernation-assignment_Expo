# PlayerNation Match Reporter - Mobile App

## Overview

PlayerNation Match Reporter is a React Native application that transforms raw football match event data into professional match reports using Large Language Models.

Users can select FIFA World Cup matches and instantly generate detailed reports containing tactical insights, key moments, player performances, and coaching observations.

## Features

- Browse FIFA World Cup matches
- Generate AI-powered match reports
- Clean and responsive mobile UI
- Loading and error states
- Real-time API integration
- Android APK support

## Tech Stack

- React Native
- Expo
- TypeScript
- React Navigation
- React Query
- Axios

## Project Structure

src/
├── screens/
├── components/
├── navigation/
├── services/
├── hooks/
├── types/
└── utils/

## System

## System Architecture

```text
┌─────────────────────┐
│ React Native App    │
│                     │
│ Match List Screen   │
│ Match Report Screen │
└──────────┬──────────┘
           │
           │ REST API
           ▼
┌─────────────────────┐
│ Node.js Backend     │
│                     │
│ Match APIs          │
│ Report APIs         │
│ Processing Layer    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Data Processing     │
│                     │
│ Goals               │
│ Cards               │
│ Shots               │
│ Possession          │
│ Key Moments         │
│ Top Players         │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Groq LLM            │
│ Llama Model         │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Match Report JSON   │
└─────────────────────┘
```

### Report Generation Flow

1. User selects a match.
2. Backend loads match events.
3. Processing pipeline extracts football insights.
4. Structured data is sent to the LLM.
5. LLM generates a match report.
6. Mobile application displays the final report.

## Installation

Install dependencies:

npm install

Start development server:

npx expo start

Run on Android:

npx expo start --android

Run on iOS:

npx expo start --ios

## Environment Configuration

Update API base URL inside:

src/services/api.ts

Example:

const BASE_URL = "https://your-backend-url.com";

## App Flow

1. User opens application
2. Match list is loaded from backend
3. User selects a match
4. Backend processes match data
5. LLM generates report
6. Report is displayed in the UI

## Screens

### Match List Screen

Displays available FIFA World Cup matches.

### Match Report Screen

Displays:

- Match Summary
- Key Moments
- Standout Players
- Tactical Analysis
- Coaching Insights

## State Management

The application uses React Query for:

- API requests
- Data caching
- Loading states
- Error handling

## Error Handling

The app gracefully handles:

- Network failures
- API failures
- Empty reports
- Invalid responses

## APK Build

Build Android APK:

eas build --platform android --profile preview

APK is generated using Expo Application Services (EAS).

## Future Improvements

- Team logos
- Dark mode
- Offline caching
- Match search and filtering
- Report sharing
- Push notifications

## Author

Vishwajeet Sharma
