const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/database");
const cookieParser = require("cookie-parser");
const passport = require("./config/passport.js");
const authRouter = require("./routes/authRouter");
const userRouter = require("./routes/userRouter");

const app = express();

// Middleware
app.use(cors());

const polarWebhook = require("./controllers/polarWebhook");
app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }), // raw body, only for this route
  polarWebhook,
);

app.use(express.json());
app.use(cookieParser()); // before passport, since the JWT strategy reads cookies
app.use(passport.initialize());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/payments", require("./routes/paymentRoutes")); // once, after passport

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
