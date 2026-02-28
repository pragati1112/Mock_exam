const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.session.token;

  if (!token) return res.redirect("/login");

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.redirect("/login");
  }
};