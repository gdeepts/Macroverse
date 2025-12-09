const express = require("express");
const router = express.Router();
const usersController = require("../controllers/userAuth");
const jwtAuthenticator = require("../middlewares/jwt"); // ADD THIS

router.post("/signup", usersController.usersSignup);
router.post("/login", usersController.usersLogin);
router.get("/me", jwtAuthenticator, usersController.getUserProfile); // ADD THIS

module.exports = router;