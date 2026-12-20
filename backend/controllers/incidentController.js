const Incident = require("../models/incident");
const Project = require("../models/project");

// GET all incidents
const getIncidents = async (req, res, next) => {
  try {
    const incidents = await Incident.find()
      .populate("projectId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents
    });

  } catch (error) {
    next(error);
  }
};

// CREATE incident
const createIncident = async (req, res, next) => {
  try {
    const {
      projectId,
      title,
      description,
      severity,
      status
    } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    const incident = await Incident.create({
      projectId,
      title,
      description,
      severity,
      status
    });

    res.status(201).json({
      success: true,
      message: "Incident created successfully",
      data: incident
    });

  } catch (error) {
    next(error);
  }
};

// UPDATE incident status
const updateIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      data: incident
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getIncidents,
  createIncident,
  updateIncident
};