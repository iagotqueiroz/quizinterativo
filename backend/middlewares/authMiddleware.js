const jwt = require("jsonwebtoken");
function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : req.query.token || "";
  if (!token) return res.status(401).json({ message: "Login necessário." });
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ message: "Sessão inválida ou expirada." });
  }
}
module.exports = auth;
