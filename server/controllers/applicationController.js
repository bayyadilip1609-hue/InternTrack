
const Application = require("../models/Application");
const mongoose = require("mongoose");

const sendValidationError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    console.error(error);
    const dateError =
      (error.name === "CastError" && error.path === "appliedDate") ||
      (error.name === "ValidationError" &&
        error.errors.appliedDate?.name === "CastError");
    return res.status(400).json({
      success: false,
      message: dateError
        ? "Please provide a valid application date"
        : "Invalid application data",
    });
  }

  return null;
};

const sendServerError = (res, error) => {
  console.error(error);
  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred",
  });
};

// CREATE application
exports.createApplication = async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      message: "Application added successfully",
      data: application,
    });
  } catch (error) {
    const validationResponse = sendValidationError(res, error);
    if (validationResponse) return validationResponse;
    sendServerError(res, error);
  }
};

// GET all applications
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    sendServerError(res, error);
  }
};

// UPDATE application
exports.updateApplication = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid application ID",
    });
  }

  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: application,
    });
  } catch (error) {
    const validationResponse = sendValidationError(res, error);
    if (validationResponse) return validationResponse;
    sendServerError(res, error);
  }
};

// DELETE application
exports.deleteApplication = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid application ID",
    });
  }

  try {
    const application = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    sendServerError(res, error);
  }
};
