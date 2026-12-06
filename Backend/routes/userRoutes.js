
const express = require("express");

const {
  updateProfile,
  getProfile,
  toggleBlockUser,
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// GET PROFILE


router.get(
  "/getAll",
  authMiddleware,
  getProfile
);


// UPDATE PROFILE


router.patch(
  "/update/:id",
  authMiddleware,
  updateProfile
);


// BLOCK / UNBLOCK USER
// ADMIN ONLY


router.patch(
  "/block/:id",
  authMiddleware,
  roleMiddleware("admin"),
  toggleBlockUser
);

module.exports = router;

