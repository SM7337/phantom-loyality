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
router.post("/business/createReward", userController.createReward);
router.post("/business/deleteReward", userController.deleteReward);
router.post("/business/optOut", userController.optOutCustomer);
router.post("/business/customSms", userController.sendCustomSms);

router.patch("/business/rename", userController.renameBusiness);
router.patch("/business/pph", userController.updatePointRule);
router.patch("/business/editReward", userController.editReward);

// Cashier stuff
router.post("/cashier/new", userController.newPurchase);

router.patch(
  "/cashier/acceptOrRejectRedeem",
  userController.acceptOrRejectRedeem,
);

// User stuff
router.post("/customer/claimReward", userController.claimReward);

module.exports = router;
