console.log("Auth routes working...");

const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/AuthController");

router.post("/signup", AuthController.signup);
 router.post("/login", AuthController.login);

router.get("/test", (req, res) => {
  res.send("Auth route is working");
});

module.exports = router;