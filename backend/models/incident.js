
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: [true, "Project is required"]
    },
    title: {
      type: String,
      required: [true, "Incident title is required"],
      trim: true,
      maxlength: 150
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    },
    status: {
      type: String,
      enum: ["Open", "Investigating", "Resolved"],
      default: "Open"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Incident", incidentSchema);
