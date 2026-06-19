require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const { connectDB } = require("./src/config/db");
const analyticsRoutes = require("./src/routes/analytics");
const expensesRoutes = require("./src/routes/expenses");
const groupsRoutes = require("./src/routes/groups");
const userRoutes = require("./src/routes/user");
const authRoutes = require("./src/routes/auth");
const settlementsRoutes = require("./src/routes/settlements");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/analytics", analyticsRoutes);
app.use("/api/expenses", expensesRoutes);
app.use("/api/groups", groupsRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/settlements", settlementsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || "Internal server error"
  });
});

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
