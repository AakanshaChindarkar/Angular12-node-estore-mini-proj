const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// JWT secret key (put in .env in real projects)
const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// register

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser)
      return res.status(400).json({ error: "User already exists" });

    // Create user.
    // The 'role' will default to 'customer' and 'isAdmin' to 'false'
    // because of the model definition.
    const user = await User.create({ email, password });

    // NOTE: If you need to explicitly create an admin, you would add logic
    // const adminUser = await User.create({ email, password, role: 'admin', isAdmin: true });

    res.status(201).json({
      message: "User registered successfully",
      userId: user.id,
      // Optionally return the role/isAdmin flag for confirmation
      role: user.role,
      isAdmin: user.isAdmin,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to register user", details: err.message });
  }
};

// Login a user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ error: "User not found" });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

    // Generate JWT token
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ message: "Login successful", token, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed", details: err.message });
  }
};

// Optional: get all users (for testing/admin)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "email", "createdAt"],
    });
    res.json(users);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Failed to fetch users", details: err.message });
  }
};
