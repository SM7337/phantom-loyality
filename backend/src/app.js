const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/database");
const cookieParser = require("cookie-parser");
const passport = require("./config/passport.js");
const authRouter = require("./routes/authRouter");
const businessRouter = require("./routes/businessRouter");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use(cookieParser()); // must come before passport, since the JWT strategy reads cookies
app.use(passport.initialize());

app.use("/api/auth", authRouter);
app.use("/api/business", businessRouter);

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
