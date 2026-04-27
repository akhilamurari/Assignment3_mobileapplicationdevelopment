// store/reportSlice.ts
// Redux Toolkit Slice for FieldReportX
// Manages field report form state including title, location, notes and status

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Shape of a single submitted report
interface Report {
  id: string;
  title: string;
  location: string;
  notes: string;
  status: 'draft' | 'submitted';
  submittedAt: string | null;
}

// Shape of the entire report state
interface ReportState {
  // Current form being filled
  currentReport: {
    title: string;
    location: string;
    notes: string;
    status: 'draft' | 'submitted';
    submittedAt: string | null;
  };
  // History of all submitted reports
  submittedReports: Report[];
}

// Initial empty state
const initialState: ReportState = {
  currentReport: {
    title: '',
    location: '',
    notes: '',
    status: 'draft',
    submittedAt: null,
  },
  submittedReports: [],
};

// Create the Redux slice with actions
const reportSlice = createSlice({
  name: 'report',
  initialState,
  reducers: {
    // Update the report title
    setTitle: (state, action: PayloadAction<string>) => {
      state.currentReport.title = action.payload;
    },
    // Update the report location
    setLocation: (state, action: PayloadAction<string>) => {
      state.currentReport.location = action.payload;
    },
    // Update the report notes
    setNotes: (state, action: PayloadAction<string>) => {
      state.currentReport.notes = action.payload;
    },
    // Submit the report — saves to history and resets form
    submitReport: (state) => {
      const timestamp = new Date().toISOString();
      // Add to submitted reports history
      state.submittedReports.push({
        id: timestamp,
        title: state.currentReport.title,
        location: state.currentReport.location,
        notes: state.currentReport.notes,
        status: 'submitted',
        submittedAt: timestamp,
      });
      // Reset current form to draft
      state.currentReport = {
        title: '',
        location: '',
        notes: '',
        status: 'draft',
        submittedAt: null,
      };
    },
    // Reset current form only
    resetReport: (state) => {
      state.currentReport = {
        title: '',
        location: '',
        notes: '',
        status: 'draft',
        submittedAt: null,
      };
    },
  },
});

// Export actions for use in components
export const {
  setTitle,
  setLocation,
  setNotes,
  submitReport,
  resetReport,
} = reportSlice.actions;

// Export reducer for the store
export default reportSlice.reducer;