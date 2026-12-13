const crypto = require("crypto");

const generateReference = () => {
  return `PLRWD-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
};

module.exports = generateReference;
