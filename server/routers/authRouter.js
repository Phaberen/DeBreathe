import { Router } from "express";
import db from "../database/connection.js";
import bcrypt from "bcrypt";
import { sendSignupEmail } from "../util/emailUtil.js";

const router = Router();

export function isAuthenticated(req, res, next) {
  if (!req.session.user) {
    return res.status(401).send({ errorMessage: "You must be logged in" });
  }
  next();
}


router.post("/api/register", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).send({ errorMessage: "Email and password are required" });
  }

  const hashedPassword = await bcrypt.hash(password, 14);

  try {
    db.prepare("INSERT INTO users (email, password) VALUES (?, ?)").run(email, hashedPassword);
    res.status(201).send({ data: "User created" });
  } catch {
    res.status(409).send({ errorMessage: "Email is already in use" });
  }
});

router.post("/api/login", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).send({ errorMessage: "Email and password are required" });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).send({ errorMessage: "Wrong email or password" });
  }

  req.session.user = { id: user.id, email: user.email };
  res.send({ data: req.session.user });
});

router.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.send({ data: "Logged out" });
  });
});

router.get("/api/me", isAuthenticated, (req, res) => {
  res.send({ data: req.session.user });
});


export default router;
