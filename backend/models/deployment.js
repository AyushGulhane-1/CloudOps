
const mongoose = require("mongoose");

const deploymentSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: [true, "Project is required"]
    },
    version: {
      type: String,
      required: [true, "Version is required"],
      trim: true
    },
    environment: {
      type: String,
      enum: ["Development", "Staging", "Production"],
      required: true
    },
    status: {
      type: String,
      enum: ["Pending", "Successful", "Failed"],
      default: "Pending"
    },
    commitHash: {
      type: String,
      trim: true,
      default: ""
    },
    deploymentNotes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Deployment", deploymentSchema);
