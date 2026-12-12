const { requireAuth } = require("../middleware/auth.js");

const express = require("express");
const router = express.Router();
router.use(requireAuth); // everything below is protected

const userController = require("../controllers/userController.js");

router.get("/data", userController.getUserData);

router.post("/business/create", userController.createBusiness);

router.patch("/business/rename", userController.renameBusiness);
router.patch("/business/pph", userController.updatePointRule);

router.post("/cashier/create", userController.createCashier);

module.exports = router;
