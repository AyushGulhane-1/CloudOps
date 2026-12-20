const Project = require("../models/project");

  
const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });

  } catch (error) {
        next(error);
    }
};
;

const createProject = async (req, res, next) => {
    try{
        const{name, description, environment, repositoryUrl}= req.body;

        const project = await Project.create({
            name,
            description,
            environment,
            repositoryUrl
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};

const updateProject = async(req, res, next) => {
    try{
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if(!project){
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });
        
    } catch (error) {
        next(error);
    }
};

const deleteProject = async (req, res, next) => {
    try{
        const project = await Project.findByIdAndDelete(req.params.id);

        if(!project){
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });
    
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProjects,
    createProject,
    updateProject,
    deleteProject
};