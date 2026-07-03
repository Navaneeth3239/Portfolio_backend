import express from "express";
import Profile from "../models/Profile.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// @desc    Get site profile
// @route   GET /api/profile
// @access  Public
router.get("/", async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      // If no profile, seed one or return empty
      profile = await Profile.create({});
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update site profile
// @route   PUT /api/profile
// @route   POST /api/profile (fallback in case frontend uses POST instead of PUT)
// @access  Private
const updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();

    if (profile) {
      profile = await Profile.findByIdAndUpdate(profile._id, req.body, {
        new: true,
        runValidators: true,
      });
    } else {
      profile = await Profile.create(req.body);
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

router.put("/", protect, updateProfile);
router.post("/", protect, updateProfile);

export default router;
