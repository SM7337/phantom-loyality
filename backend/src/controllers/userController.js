const Business = require("../models/Business");
const Cashier = require("../models/Cashier");
const User = require("../models/User");
const Purchase = require("../models/Purchase");
const Membership = require("../models/Membership");

const getUserData = async (req, res) => {
  try {
    const data = {};

    data.businesses = await Business.find({
      owner: req.user._id,
    });

    const businessIds = data.businesses.map((business) => business._id);

    data.cashiers = await Cashier.find({
      employer: { $in: businessIds },
    })
      .populate("user", "username name")
      .populate("employer", "name");

    data.businessPurchases = await Purchase.find({
      employer: { $in: businessIds },
    })
      .populate("customer", "name username")
      .populate("cashier", "name username")
      .populate("employer", "businessName")
      .sort({ createdAt: -1 });

    const jobs = await Cashier.find({
      user: req.user._id,
    }).populate("employer", "businessName");

    data.employers = jobs.map((me) => ({
      _id: me.employer._id,
      name: me.employer.businessName,
    }));

    data.cashierPurchases = await Purchase.find({
      cashier: req.user._id,
    })
      .populate("customer", "name username")
      .populate("employer", "businessName")
      .sort({ createdAt: -1 });

    data.userPurchases = await Purchase.find({
      customer: req.user._id,
    })
      .populate("customer", "name username ")
      .populate("cashier", "name username")
      .populate("employer", "businessName")
      .sort({ createdAt: -1 });

    const dataBusinessIds = await Business.find({
      owner: req.user._id,
    }).distinct("_id");

    data.membershipBusinesses = await Membership.find({
      $or: [{ customer: req.user._id }, { business: { $in: dataBusinessIds } }],
    })
      .populate("business", "businessName pph owner")
      .populate("customer", "name username phone")
      .sort({ createdAt: -1 });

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
  try {
    const un = req.body.username;
    const bid = req.body.bid;

    console.log(un);
    console.log(bid);

    const user = await User.findOne({ username: un });
    const employer = await Business.findById(bid);

    if (!user) {
      return res.status(409).json({ error: "User not found" });
    }

    if (!employer) {
      return res.status(409).json({ error: "Employer not found" });
    }

    const cashier = await Cashier.create({
      user: user._id,
      employer: employer._id,
    });

    res.status(201).json({
      message: "Cashier registered successfully",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed to register cashier" });
  }
};

const fireCashier = async (req, res, next) => {
  try {
    const cid = req.body.cid;

    const cashier = await Cashier.findByIdAndDelete(cid);

    if (!cashier) {
      return res.status(404).json({ error: "Cashier not found" });
    }

    return res.status(200).json({
      message: "Cashier deleted successfully",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed to fire cashier" });
  }
};

const newPurchase = async (req, res, next) => {
  try {
    const { cun, amount, details, eid } = req.body;

    const customer = await User.findOne({ username: cun });
    const employer = await Business.findById(eid);

    if (!customer) {
      return res.status(404).json({
        error: "Customer not found",
      });
    }

    if (!employer) {
      return res.status(404).json({
        error: "Business not found",
      });
    }

    const membership = await Membership.findOne({
      customer: customer._id,
      business: employer._id,
    });

    if (!membership) {
      // Register automatically
      const result = await registerCustomer(customer._id, employer._id);
      if (result.success === false) {
        return res.status(500).json({
          message: result.info,
        });
      }
    }

    const purchase = await Purchase.create({
      cashier: req.user._id,
      customer: customer._id,
      employer: employer._id,
      amount: amount,
      details: details,
    });

    return res.status(200).json({
      message: "Purchase successfully",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed to record purchase" });
  }
};

const registerCustomer = async (cid, bid) => {
  const customer = await User.findById(cid);
  const business = await Business.findById(bid);

  if (!customer || !business) {
    return { success: false, info: "customer or business not found." };
  }

  // Check existing membership
  const existingMembership = await Membership.findOne({
    customer: customer._id,
    business: business._id,
  });

  if (existingMembership) {
    return {
      success: false,
      message: "Customer is already a member.",
    };
  }

  // Create membership
  const membership = await Membership.create({
    customer: customer._id,
    business: business._id,
  });

  return {
    success: true,
    message: "Customer registered successfully.",
  };
};

module.exports = {
  getUserData,
  createBusiness,
  renameBusiness,
  updatePointRule,
  createCashier,
  fireCashier,
  newPurchase,
};
