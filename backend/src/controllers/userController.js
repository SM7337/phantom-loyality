const Business = require("../models/Business");

const getUserData = async (req, res) => {
  try {
    const data = {};

    data.businesses = await Business.find({
      owner: req.user._id,
    });

    console.log(data);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createBusiness = async (req, res, next) => {
  try {
    // Owner, Name, Description
    const owner = req.user._id;
    const name = req.body.businessName;

    if (name.length < 5) {
      return res
        .status(400)
        .json({ error: "Name must be at least 5 characters" });
    }

    const business = await Business.create({
      owner: owner,
      businessName: name,
    });

    res.status(201).json({
      message: "Business created successfully",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed" });
  }
};

const renameBusiness = async (req, res, next) => {
  try {
    const { bid, newName } = req.body;

    if (!newName?.trim()) {
      return res.status(400).json({
        message: "Business name is required",
      });
    }

    const business = await Business.findOneAndUpdate(
      {
        _id: bid,
        owner: req.user._id,
      },
      {
        $set: { businessName: newName.trim() },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!business) {
      return res.status(404).json({
        message: "Business not found",
      });
    }

    res.status(200).json({
      message: "Business renamed successfully",
    });
  } catch (error) {
    next(error);
  }
};

const updatePointRule = async (req, res, next) => {
  try {
    const { id, pph } = req.body;

    if (pph <= 0) {
      return res.status(400).json({
        message: "Invalid point rule",
      });
    }

    const business = await Business.findOneAndUpdate(
      {
        _id: id,
        owner: req.user._id,
      },
      {
        $set: { pph: pph },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!business) {
      return res.status(404).json({
        message: "Business not found",
      });
    }

    res.status(200).json({
      message: "Business points rule updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

const createCashier = async (req, res, next) => {
  // Working on it
};

module.exports = {
  getUserData,
  createBusiness,
  renameBusiness,
  updatePointRule,
  createCashier,
};
