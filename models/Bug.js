import mongoose from 'mongoose';

const bugSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    reporterName: { type: String, required: true },
    reporterEmail: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    errorMessage: { type: String, default: '', trim: true },
    language: { type: String, default: '' },
    framework: { type: String, default: '' },
    expectedBehavior: { type: String, default: '', trim: true },
    actualBehavior: { type: String, default: '', trim: true },
    os: { type: String, default: '' },
    browser: { type: String, default: '' },
    category: { type: String, default: 'Uncategorized' },
    predictedSeverity: { type: String, default: 'Medium' },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Fixed'],
      default: 'Open',
    },
    fixedAt: { type: Date, default: null },
    aiSuggestion: {
      cause: { type: String, default: 'Unknown issue' },
      fix: { type: String, default: 'Try debugging step-by-step' },
      source: { type: String, default: 'rule-based' },
    },
    triage: {
      team: { type: String, default: 'General' },
      assignee: { type: String, default: '' },
      reason: { type: String, default: '' },
    },
    duplicate: {
      isDuplicate: { type: Boolean, default: false },
      duplicateOf: { type: mongoose.Schema.Types.ObjectId, ref: 'Bug', default: null },
      score: { type: Number, default: 0 },
    },
    aiSignals: {
      keywords: { type: [String], default: [] },
      confidence: { type: Number, default: 0.5 },
      model: { type: String, default: 'rule-based' },
    },
    suspectedFiles: { type: [String], default: [] },
  },
  { timestamps: true }
);

const Bug = mongoose.models.Bug || mongoose.model('Bug', bugSchema);

export default Bug;
