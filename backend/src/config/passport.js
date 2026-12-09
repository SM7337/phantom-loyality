const passport = require("passport");
const { Strategy: LocalStrategy } = require("passport-local");
const { Strategy: JwtStrategy } = require("passport-jwt");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// 1) LOCAL: used only by POST /login
passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email: email.toLowerCase() }).select(
          "+passwordHash",
        );
        const ok = user && (await bcrypt.compare(password, user.passwordHash));
        return ok
          ? done(null, user)
          : done(null, false, { message: "Invalid email or password" });
      } catch (err) {
        return done(err);
      }
    },
  ),
);

// 2) JWT: used by every protected route
const cookieExtractor = (req) => req?.cookies?.token ?? null;

passport.use(
  new JwtStrategy(
    { jwtFromRequest: cookieExtractor, secretOrKey: process.env.JWT_SECRET },
    async (payload, done) => {
      try {
        const user = await User.findById(payload.sub);
        return done(null, user || false);
      } catch (err) {
        return done(err, false);
      }
    },
  ),
);

module.exports = passport;
