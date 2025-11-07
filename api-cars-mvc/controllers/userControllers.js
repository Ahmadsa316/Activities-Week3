const User = require("../models/userModel");

// Get all users
exports.getAll = (req, res) => {
  const users = User.getAll();
  res.status(200).json(users);
};

// Get one user by ID
exports.getOne = (req, res) => {
  const user = User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(user);
};

// Add a new user
exports.addOne = (req, res) => {
  const newUser = User.addOne({ ...req.body });
  if (!newUser) {
    return res.status(400).json({ message: "Invalid user data" });
  }
  res.status(201).json(newUser);
};

// Update a user by ID
exports.updateOne = (req, res) => {
  const updatedUser = User.updateOneById(req.params.id, { ...req.body });
  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(updatedUser);
};

// Delete a user by ID
exports.deleteOne = (req, res) => {
  const deleted = User.deleteOneById(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ message: "User deleted successfully" });
};
