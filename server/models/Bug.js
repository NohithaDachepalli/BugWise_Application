const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: String,
  description: String,
  errorMessage: String,
  priority: String,
  status: {
    type: String,
    enum: ["Open", "In Progress", "Fixed"],
    default: "Open",
  },
  aiSuggestion: {
    cause: String,
    fix: String,
  },
}, { timestamps: true });

module.exports = mongoose.model("Bug", bugSchema);
