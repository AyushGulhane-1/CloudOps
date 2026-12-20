
const express = require("express");
const router = express.Router();

const {
  getDeployments,
  createDeployment
} = require("../controllers/deploymentController");

router.get("/", getDeployments);
router.post("/", createDeployment);

module.exports = router;
