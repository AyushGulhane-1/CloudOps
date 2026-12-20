const Deployment = require("../models/deployment");
const Project = require("../models/project");

// GET all deployments
const getDeployments = async (req, res, next) => {
  try {
    const deployments = await Deployment.find()
      .populate("projectId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: deployments.length,
      data: deployments
    });

  } catch (error) {
    next(error);
  }
};

// CREATE deployment
const createDeployment = async (req, res, next) => {
  try {
    const {
      projectId,
      version,
      environment,
      status,
      commitHash,
      deploymentNotes
    } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    const deployment = await Deployment.create({
      projectId,
      version,
      environment,
      status,
      commitHash,
      deploymentNotes
    });

    res.status(201).json({
      success: true,
      message: "Deployment recorded successfully",
      data: deployment
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDeployments,
  createDeployment
};