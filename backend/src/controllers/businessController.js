const Business = require("../models/Business");

const createBusiness = async (req, res, next) => {
  try {
    // Owner, Name, Description
    const owner = req.user._id;
    const name = req.body.name;
    const description = req.body.desc;

    if (name.length < 5) {
      return res
        .status(400)
        .json({ error: "Name must be at least 5 characters" });
    }

    const business = await Business.create({
      owner: owner,
      businessName: name,
      description: description,
    });

    res.status(201).json({
      message: "Business created successfully",
      business,
    });
  } catch (err) {
    next(err);
  }
};

const getBusinesses = async (req, res) => {
  try {
    const businesses = await Business.find({
      owner: req.user._id,
    });

    res.status(200).json({
      businesses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createBusiness, getBusinesses };
