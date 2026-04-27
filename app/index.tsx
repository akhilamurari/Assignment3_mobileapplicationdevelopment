// app/index.tsx
// FieldReportX Main Screen
// Demonstrates Redux Toolkit state management
// for field reporting context

import React from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import {
    resetReport,
    setLocation,
    setNotes,
    setTitle,
    submitReport,
} from '../store/reportSlice';
import { AppDispatch, RootState, store } from '../store/store';

// Main form component — uses Redux state
function ReportForm() {
  const dispatch = useDispatch<AppDispatch>();

  // Get current form state from Redux store
  const { title, location, notes, status, submittedAt } = useSelector(
    (state: RootState) => state.report.currentReport
  );

  // Get all submitted reports from Redux store
  const submittedReports = useSelector(
    (state: RootState) => state.report.submittedReports
  );

  // Handle report submission
  const handleSubmit = () => {
    try {
      // Validate form before submitting
      if (!title || !location || !notes) {
        Alert.alert(
          'Missing Fields',
          'Please fill in all fields before submitting.'
        );
        return;
      }
      // Dispatch submit action to Redux store
      dispatch(submitReport());
      Alert.alert(
        'Report Submitted',
        'Your field report has been submitted successfully.'
      );
    } catch (error) {
      Alert.alert(
        'Submission Failed',
        'Something went wrong. Please try again.'
      );
    }
  };

  // Handle reset
  const handleReset = () => {
    dispatch(resetReport());
    Alert.alert('Report Reset', 'Form has been cleared.');
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>FieldReportX</Text>
      <Text style={styles.subheader}>Field Report Form</Text>

      {/* Status Badge */}
      <View
        style={[
          styles.statusBadge,
          status === 'submitted'
            ? styles.statusSubmitted
            : styles.statusDraft,
        ]}
      >
        <Text style={styles.statusText}>
          Status: {status.toUpperCase()}
        </Text>
      </View>

      {/* Report Title Field */}
      <Text style={styles.label}>Report Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter report title"
        value={title}
        onChangeText={(text) => dispatch(setTitle(text))}
      />

      {/* Location Field */}
      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter inspection location"
        value={location}
        onChangeText={(text) => dispatch(setLocation(text))}
      />

      {/* Notes Field */}
      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={styles.inputMultiline}
        placeholder="Enter inspection notes"
        value={notes}
        onChangeText={(text) => dispatch(setNotes(text))}
        multiline
        numberOfLines={4}
      />

      {/* Redux State Live Preview */}
      <View style={styles.previewBox}>
        <Text style={styles.previewTitle}>
          Live Redux State Preview
        </Text>
        <Text style={styles.previewText}>
          Title: {title || '—'}
        </Text>
        <Text style={styles.previewText}>
          Location: {location || '—'}
        </Text>
        <Text style={styles.previewText}>
          Notes: {notes || '—'}
        </Text>
        <Text style={styles.previewText}>
          Status: {status}
        </Text>
        <Text style={styles.previewText}>
          Submitted At: {submittedAt || '—'}
        </Text>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.button, styles.submitButton]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Submit Report</Text>
      </TouchableOpacity>

      {/* Reset Button */}
      <TouchableOpacity
        style={[styles.button, styles.resetButton]}
        onPress={handleReset}
      >
        <Text style={styles.buttonText}>Reset Form</Text>
      </TouchableOpacity>

      {/* Submitted Reports History */}
      <Text style={styles.sectionHeader}>
        Submitted Reports ({submittedReports.length})
      </Text>

      {submittedReports.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>
            No reports submitted yet.
          </Text>
        </View>
      ) : (
        submittedReports.map((report) => (
          <View key={report.id} style={styles.reportCard}>
            <Text style={styles.reportTitle}>
              {report.title}
            </Text>
            <Text style={styles.reportDetail}>
              📍 {report.location}
            </Text>
            <Text style={styles.reportDetail}>
              📝 {report.notes}
            </Text>
            <Text style={styles.reportDetail}>
              ✅ Submitted:{' '}
              {new Date(report.submittedAt!).toLocaleString()}
            </Text>
          </View>
        ))
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Powered by Redux Toolkit
        </Text>
      </View>

    </ScrollView>
  );
}

// Root component wraps everything in Redux Provider
export default function App() {
  return (
    <Provider store={store}>
      <ReportForm />
    </Provider>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  statusBadge: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  statusDraft: {
    backgroundColor: '#ffa500',
  },
  statusSubmitted: {
    backgroundColor: '#28a745',
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputMultiline: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    height: 100,
    textAlignVertical: 'top',
  },
  previewBox: {
    backgroundColor: '#1a1a2e',
    borderRadius: 8,
    padding: 16,
    marginTop: 20,
    marginBottom: 10,
  },
  previewTitle: {
    color: '#ffa500',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 8,
  },
  previewText: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 4,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  submitButton: {
    backgroundColor: '#1a1a2e',
  },
  resetButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginTop: 30,
    marginBottom: 10,
  },
  emptyBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
  },
  reportCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  reportDetail: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  footer: {
    marginTop: 30,
    marginBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    color: '#999',
    fontSize: 12,
  },
});