import express from "express";
import User from "../models/User.js";
import Property from "../models/Property.js";

const router = express.Router();

// ADD / REMOVE FAVORITE
router.post("/", async (req, res) => {
  try {
    const { userId, propertyId } = req.body;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.favorites.includes(propertyId)) {
      user.favorites.pull(propertyId);
    } else {
      user.favorites.push(propertyId);
    }

    await user.save();
    res.json({ message: "Favorite updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET USER FAVORITES
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("favorites");
    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
