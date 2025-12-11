# UI Code Challenge!

This small assignment will help evaluate your front end development capabilities. You will be evaluated on design choices (friction, scalability, etc), efficient and effective coding, and style.

## Challenge

Create a mobile first, two page app for reviewing tennis courts. A user should be able to see a display of courts, search for a specific court, select a court detail view, and leave a review.

## Rules

1. Pull this repo locally and work on your own branch
2. Maximum time is 4 hours
3. You will only be evaluated on how it looks on mobile device sizes
4. No backend, all data will be mocked
5. You do not need to write tests for this exercise given the time limit
6. When you are done, submit a PR to this repo.

## Hints

- Do not use frameworks outside of the JavaScript/Typescript ecosystem
- Submissions using React Native are preferred but React, Next, or pure JavaScript are acceptable
- Bonus points if you mock > 50 courts as this will let you show off your scalable design skills
- You can use coding assistants, but include every prompt you used in your PR
- Your job is to delight users

Good luck!

## Submission Implementation

This solution implements the Tennis Court Review App using **React Native (Expo)** and **NativeWind (Tailwind CSS)**.

### Features

- **Mobile-First Design**: Responsive layout optimized for mobile screens using Tailwind CSS.
- **Mock Data**: Generates **60 unique tennis courts** with varied names, locations, ratings, and prices to demonstrate scalability.
- **Search**: Real-time filtering by court name and location.
- **Court Details**: Rich detail view with rating, surface type, price, and scrollable reviews.
- **Review System**: Modal form for submitting reviews, featuring `KeyboardAvoidingView` for better UX on smaller screens.
- **Polished UI**: Includes empty states for search results and interactive touch feedback.

### Tech Stack

- **Framework**: React Native (Expo SDK 52)
- **Routing**: Expo Router (File-based navigation)
- **Styling**: NativeWind v4 (Tailwind CSS)
- **Language**: TypeScript

### AI Usage

As permitted by the rules, this project was architected and implemented with the assistance of an AI coding agent (Google DeepMind Antigravity) to accelerate setup, boilerplate generation, and component implementation while ensuring code quality and adherence to best practices.

### How to Run

1. Navigate to the app directory:
   ```bash
   cd tennis-court-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npx expo start
   ```
4. Run on Android (`a`), iOS (`i`), or scan the QR code with the Expo Go app.
