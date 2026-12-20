const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true,"Project is required"],
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            trim: true,
            maxlength: 500,
            default:""
        },

        environment: {
            type: String,
            enum: ["Development", "Staging", "Production"],
            required: [true,"Environment is required"]
        },

        repositoryUrl: {
            type: String,
            trim: true,
            default: "",
            validate: {
                validator: value => !value || /^https?:\/\/.+/.test(value),
                message: "Enter a valid repository URL"
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.models.Project || mongoose.model("Project", projectSchema);