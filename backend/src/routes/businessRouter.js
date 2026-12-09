const { requireAuth } = require("../middleware/auth.js");

const express = require("express");
const router = express.Router();
router.use(requireAuth); // everything below is protected

const businessController = require("../controllers/businessController.js");

router.get("/all", businessController.getBusinesses);

router.post("/create", businessController.createBusiness);

module.exports = router;
