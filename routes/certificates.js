import express from "express";
import Certificate from "../models/Certificate.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// @desc    Get all certificates
// @route   GET /api/certificates
// @access  Public
router.get("/", async (req, res) => {
  try {
    const certificates = await Certificate.find().sort({ sort_order: 1 });
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a certificate
// @route   POST /api/certificates
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const certificate = await Certificate.create(req.body);
    res.status(201).json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update a certificate
// @route   PUT /api/certificates/:id
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a certificate
// @route   DELETE /api/certificates/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndDelete(req.params.id);

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.json({ message: "Certificate deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
