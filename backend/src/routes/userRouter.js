const { requireAuth } = require("../middleware/auth.js");

const express = require("express");
const router = express.Router();
router.use(requireAuth); // everything below is protected

const userController = require("../controllers/userController.js");

router.get("/data", userController.getUserData);

// Business stuff
router.post("/business/create", userController.createBusiness);
router.post("/business/newCashier", userController.createCashier);
router.post("/business/fireCashier", userController.fireCashier);

router.patch("/business/rename", userController.renameBusiness);
router.patch("/business/pph", userController.updatePointRule);

// Cashier stuff
router.post("/cashier/new", userController.newPurchase);

module.exports = router;
