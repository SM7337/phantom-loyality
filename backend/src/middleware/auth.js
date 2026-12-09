const passport = require("../config/passport.js");

const requireAuth = passport.authenticate("jwt", { session: false });

module.exports = { requireAuth };
