const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/database");
const userRoutes = require("./routes/userRouter");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

// Test route
app.get("/api/health", (req, res) => {
  res.json({
    message: "Phantom Loyalty API is running!",
  });
});

// Start server
async function startServer() {
  await connectDatabase();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Phantom Loyalty API running on port ${PORT}`);
  });
}

startServer();
