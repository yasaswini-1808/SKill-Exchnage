import User from "../models/User.js";

// Get user profile
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User profile retrieved successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const { name, bio, location, profilePicture, availability } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        name: name || undefined,
        bio: bio || undefined,
        location: location || undefined,
        profilePicture: profilePicture || undefined,
        availability: availability || undefined,
      },
      { new: true, runValidators: true },
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User profile updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add skills
export const addSkills = async (req, res) => {
  try {
    const { skillsTeach, skillsLearn } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        $addToSet: {
          skillsTeach: { $each: skillsTeach || [] },
          skillsLearn: { $each: skillsLearn || [] },
        },
      },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Skills added successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Remove skill
export const removeSkill = async (req, res) => {
  try {
    const { skill, type } = req.body; // type: 'teach' or 'learn'

    const updateField = type === "teach" ? "skillsTeach" : "skillsLearn";

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $pull: { [updateField]: skill } },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Skill removed successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      message: "Users retrieved successfully",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User retrieved successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
