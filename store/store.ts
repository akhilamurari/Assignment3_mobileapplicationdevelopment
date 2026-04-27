// store/store.ts
// Redux Store Configuration for FieldReportX
// This is the central state container for the entire application

import { configureStore } from '@reduxjs/toolkit';
import reportReducer from './reportSlice';

// Create the Redux store with our report reducer
export const store = configureStore({
  reducer: {
    report: reportReducer,
  },
});

// RootState gives us the shape of the entire store
// AppDispatch gives us the type of the dispatch function
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;