
const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// Allowed application statuses
const allowedStatuses = [
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
];

// Validate application details
const validateApplication = (data) => {
  const errors = [];

  if (!data.company || !data.company.trim()) {
    errors.push("Company name is required.");
  }

  if (!data.role || !data.role.trim()) {
    errors.push("Job role is required.");
  }

  if (
    data.status !== undefined &&
    !allowedStatuses.includes(data.status)
  ) {
    errors.push("Please provide a valid application status.");
  }

  if (data.jobLink && data.jobLink.trim()) {
    try {
      const url = new URL(data.jobLink);

      if (!["http:", "https:"].includes(url.protocol)) {
        errors.push("Job link must start with http or https.");
      }
    } catch {
      errors.push("Please provide a valid job link.");
    }
  }

  return errors;
};

// GET all applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1,
    });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch applications.",
    });
  }
});

// POST a new application
router.post("/", async (req, res) => {
  try {
    const errors = validateApplication(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        message: errors.join(" "),
      });
    }

    const application = new Application(req.body);
    const savedApplication = await application.save();

    res.status(201).json(savedApplication);
  } catch (error) {
    res.status(500).json({
      message: "Unable to create application.",
    });
  }
});

// UPDATE an application
router.put("/:id", async (req, res) => {
  try {
    const errors = validateApplication(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        message: errors.join(" "),
      });
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    res.status(200).json(updatedApplication);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid application ID.",
      });
    }

    res.status(500).json({
      message: "Unable to update application.",
    });
  }
});

// DELETE an application
router.delete("/:id", async (req, res) => {
  try {
    const deletedApplication = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!deletedApplication) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    res.status(200).json({
      message: "Application deleted successfully.",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid application ID.",
      });
    }

    res.status(500).json({
      message: "Unable to delete application.",
    });
  }
});

module.exports = router;
