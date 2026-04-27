
# FieldReportX — Redux Toolkit Prototype
### CSE5007 Mobile Application Development
### Assessment 3 — Akhila Murari (22104705)

---

## What This Project Does

This is a proof-of-concept prototype demonstrating Redux Toolkit 
state management in a React Native Expo application built for 
FieldReportX — a mobile field reporting application.

---

## Feature Implemented

**Redux Toolkit — Predictable State Management**

Redux Toolkit manages the entire field report form state including:
- Report Title
- Location
- Notes
- Submission Status (Draft / Submitted)
- Submitted Reports History

---

## Why Redux Toolkit

- Not covered in any class lab sessions
- Directly relevant to FieldReportX project
- Solves real problem of managing form data across screens
- Production ready and officially recommended by Redux team

---

## How To Run

### Step 1 — Install dependencies
npm install

### Step 2 — Start the app
npx expo start

### Step 3 — Open on iPhone
Scan QR code with Expo Go app

---

## Project Structure

```
fieldreportx-redux/
├── app/
│   └── index.tsx          — Main screen UI and form logic
├── store/
│   ├── store.ts           — Redux store configuration
│   └── reportSlice.ts     — Report state and actions
├── README.md              — This file
├── package.json           — Dependencies
└── app.json               — Expo configuration
```

---

## How The App Works

1. User fills in Report Title, Location, and Notes
2. Live Redux State Preview updates in real time
3. User taps Submit Report
4. Redux saves report to submitted reports history
5. Form resets to empty draft state
6. Submitted reports appear as green cards below

---

## Libraries Used

| Library | Version | Purpose |
|---|---|---|
| @reduxjs/toolkit | 2.2.1 | State management |
| react-redux | 9.1.0 | Connect Redux to React Native |
| expo | 52.0.0 | React Native framework |

---

## References

- Redux Toolkit Documentation: https://redux-toolkit.js.org
- React Redux Documentation: https://react-redux.js.org
- Expo Documentation: https://docs.expo.dev
- React Native Documentation: https://reactnative.dev

---

## Notes

- Prototype runs on iOS via Expo Go
- Tested on iPhone with iOS 16
- State is memory only — clears when app closes