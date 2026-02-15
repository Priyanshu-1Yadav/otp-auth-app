# 📱 Passwordless Email + OTP Authentication (React Native)

## 🚀 Overview

This project implements a **passwordless authentication flow** using **Email + OTP**, followed by a **Session Tracking screen** that monitors login duration in real time.

All logic is implemented locally as required. No backend service is used.

---

## 🛠 Tech Stack

- React Native (Expo)
- TypeScript
- Functional Components
- React Hooks (useState, useEffect, useRef)
- React Navigation (Native Stack)
- AsyncStorage (External SDK)

---

# 🔐 1. OTP Logic and Expiry Handling

## OTP Generation

A 6-digit OTP is generated locally using:

```ts
Math.floor(100000 + Math.random() * 900000)

This guarantees:

Always 6 digits

No leading zero issue

OTP Storage

OTP is stored using a Map keyed by email:

const otpStore = new Map<string, OtpRecord>()

Each record contains:

interface OtpRecord {
  otp: string
  expiresAt: number
  attemptsLeft: number
}
Why Map?

OTP must be stored per email, not globally.

Allows fast lookup by email.

Overwrites old OTP automatically on resend.

Clean deletion when expired or attempts exhausted.

OTP Expiry (60 seconds)

When generating OTP:

expiresAt: Date.now() + 60000

During validation:

if (Date.now() > record.expiresAt)

If expired:

OTP is deleted

User must resend OTP

Maximum Attempts (3)

Each wrong OTP reduces attemptsLeft

When attempts reach 0:

OTP is deleted

User must resend OTP

This prevents brute force attempts.

Resend OTP Behavior

When user taps Resend OTP:

A new OTP is generated

Old OTP is invalidated (overwritten in Map)

Attempts reset to 3

Countdown timer restarts

Event is logged

This ensures a clean state reset.

⏱ 2. Session Screen & Timer Logic

After successful OTP validation, the user is navigated to the Session screen.

The session screen shows:

Session Start Time

Live Session Duration (mm:ss)

Logout Button

Timer Implementation

The timer is implemented using a custom hook:

useSessionTimer()

It uses:

useRef → to store start timestamp

setInterval → to update duration

Cleanup function → to prevent memory leaks

Duration is calculated using:

Date.now() - startTimeRef.current
Why This Approach?

Does not reset on re-render

Safe when app goes background/foreground

No memory leaks

Proper cleanup on unmount

📊 3. External SDK Used
AsyncStorage

I chose AsyncStorage as the required external SDK.

Why AsyncStorage?

Lightweight and official React Native storage solution

No backend required

Suitable for logging events

Demonstrates SDK integration and async handling

Events Logged

The following events are logged:

OTP Generated

OTP Validation Success

OTP Validation Failure

OTP Regenerated

Logout

Events are stored in JSON format:

{
  event: string,
  timestamp: string
}

This demonstrates proper side-effect separation from UI logic.