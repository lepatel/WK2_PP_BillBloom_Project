const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function buildHttpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function validateRegistrationPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw buildHttpError(400, "Invalid request body");
  }

  const { username, email, password } = payload;

  if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string") {
    throw buildHttpError(400, "username, email and password must be strings");
  }

  const cleanedUsername = username.trim();
  const cleanedEmail = email.trim().toLowerCase();
  const cleanedPassword = password.trim();

  if (!cleanedUsername || !cleanedEmail || !cleanedPassword) {
    throw buildHttpError(400, "username, email and password are required");
  }

  if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(cleanedUsername)) {
    throw buildHttpError(
      400,
      "username must be 3-30 chars and can contain letters, numbers, _, ., -"
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
    throw buildHttpError(400, "Invalid email format");
  }

  if (cleanedPassword.length < 8 || cleanedPassword.length > 72) {
    throw buildHttpError(400, "password must be 8-72 characters");
  }

  if (!/[A-Za-z]/.test(cleanedPassword) || !/\d/.test(cleanedPassword)) {
    throw buildHttpError(400, "password must include at least one letter and one number");
  }

  return {
    username: cleanedUsername,
    email: cleanedEmail,
    password: cleanedPassword
  };
}

async function registerUser(payload) {
  const { username, email, password } = validateRegistrationPayload(payload);

  const existing = await User.findOne({
    $or: [{ email }, { username: { $regex: `^${username}$`, $options: "i" } }]
  });
  if (existing) {
    throw buildHttpError(409, "User with same email or username already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  let user;
  try {
    user = await User.create({
      username,
      email,
      password: hashedPassword
    });
  } catch (error) {
    if (error && error.code === 11000) {
      throw buildHttpError(409, "User with same email or username already exists");
    }
    throw error;
  }

  return {
    id: user._id,
    username: user.username,
    email: user.email
  };
}

async function loginUser(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw buildHttpError(400, "Invalid request body");
  }

  const { email, password } = payload;
  if (typeof email !== "string" || typeof password !== "string") {
    throw buildHttpError(400, "email and password must be strings");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPassword = password.trim();
  if (!normalizedEmail || !normalizedPassword) {
    throw buildHttpError(400, "email and password are required");
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw buildHttpError(401, "Invalid credentials");
  }

  const isValidPassword = await bcrypt.compare(normalizedPassword, user.password);
  if (!isValidPassword) {
    throw buildHttpError(401, "Invalid credentials");
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET || "bill-bloom-dev-secret",
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  };
}

module.exports = {
  registerUser,
  loginUser
};
