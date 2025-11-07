const express = require("express");
const router = express.Router();
const userController = require("../controllers/userControllers");

// Routes for Users
router.get("/", userController.getAll);
router.get("/:id", userController.getOne);
router.post("/", userController.addOne);
router.put("/:id", userController.updateOne);
router.delete("/:id", userController.deleteOne);

module.exports = router;
