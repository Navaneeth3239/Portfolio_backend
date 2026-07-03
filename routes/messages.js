import express from "express";
import Message from "../models/Message.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// @desc    Get all contact messages
// @route   GET /api/messages
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ created_at: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a contact message
// @route   POST /api/messages
// @access  Public
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || name.trim().length === 0 || name.length > 100) {
    return res.status(400).json({ message: "Invalid name (must be 1-100 characters)" });
  }
  if (!email || email.trim().length === 0 || email.length > 255) {
    return res.status(400).json({ message: "Invalid email (must be 1-255 characters)" });
  }
  if (!message || message.trim().length === 0 || message.length > 2000) {
    return res.status(400).json({ message: "Invalid message (must be 1-2000 characters)" });
  }

  try {
    const newMessage = await Message.create({ name, email, message });
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a contact message
// @route   DELETE /api/messages/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
