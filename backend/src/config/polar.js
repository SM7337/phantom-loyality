// config/polar.js
const { createPolar } = require("@polar-sh/sdk/2026-10");

const polar = createPolar({
  accessToken: process.env.POLAR_ACCESS_TOKEN,
  environment: "sandbox", // sandbox and production tokens are separate
});

module.exports = polar;
