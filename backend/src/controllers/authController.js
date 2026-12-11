const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const passport = require("../config/passport");
const User = require("../models/User");

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

const issueToken = (res, user) => {
  const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SEVEN_DAYS,
  });
};

const publicUser = (u) => ({
  id: u._id,
  username: u.username,
  name: u.name,
  email: u.email,
  phone: u.phone,
});

const signup = async (req, res, next) => {
  try {
    const username = String(req.body.username || "")
      .trim()
      .toLowerCase();
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const password = String(req.body.password || "");
    const phone = String(req.body.phone || "").trim();

    if (username.length < 3) {
      return res.status(400).json({
        id: "username",
        error: "Username must be at least 3 characters",
      });
    }
    if (name.length < 5) {
      return res
        .status(400)
        .json({ id: "name", error: "Name must be at least 5 characters" });
    }

    if (!/^\S+@\S+\.\S+$/.test(email))
      return res
        .status(400)
        .json({ id: "email", error: "Invalid email address" });

    if (!/^0\d{9}$/.test(phone)) {
      return res.status(400).json({
        id: "pn",
        error: "The phone number must be a valid Sri Lankan number.",
      });
    }

    if (password.length < 8)
      return res
        .status(400)
        .json({ id: "pw", error: "Password must be at least 8 characters" });

    if (await User.exists({ email }))
      return res
        .status(409)
        .json({ id: "email", error: "Email already registered" });
    if (await User.exists({ username }))
      return res
        .status(409)
        .json({ id: "username", error: "Username already taken" });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      username: username,
      name: name,
      email: email,
      passwordHash: passwordHash,
      phone: phone,
    });

    issueToken(res, user); // sign them in immediately
    res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    if (err.code === 11000)
      // two simultaneous signups, same email
      return res.status(409).json({ error: "Email already registered" });
    next(err);
  }
};

const login = async (req, res, next) => {
  passport.authenticate("local", { session: false }, (err, user, info) => {
    if (err) return next(err); // DB crashed
    if (!user) return res.status(401).json({ error: info?.message }); // wrong credentials
    issueToken(res, user); // success: sign JWT, set cookie
    res.json({ user: publicUser(user) });
  })(req, res, next);
};

const logout = async (req, res) => {
  res.clearCookie("token");
  res.json({ ok: true });
};

const getMe = async (req, res) => {
  res.json({ user: publicUser(req.user) });
};

module.exports = {
  signup,
  login,
  logout,
  getMe,
};
