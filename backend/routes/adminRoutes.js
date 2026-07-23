const r = require("express").Router();
const c = require("../controllers/adminController");
const auth = require("../middlewares/authMiddleware");
const { loginLimiter } = require("../middlewares/rateLimitMiddleware");
r.post("/login", loginLimiter, c.login);
r.get("/leads", auth, c.list);
r.get("/leads/export", auth, c.csv);
r.get("/leads/:id", auth, c.get);
module.exports = r;
