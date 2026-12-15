const Business = require("../models/Business");
const Cashier = require("../models/Cashier");
const User = require("../models/User");
const Purchase = require("../models/Purchase");
const Membership = require("../models/Membership");
const Reward = require("../models/Reward");
const Redeem = require("../models/Redeem");
const SMS = require("../models/SMS");

const { sendSms } = require("../services/sms");

const generateReference = require("../utils/referenceGenerator");

const sendMsg = async (cid, bid, content, type) => {
  try {
    const customer = await User.findById(cid);
    const business = await Business.findById(bid);

    if (!customer || !business) {
      return { success: false, info: "Invalid ID's" };
    }

    await sendSms(customer.phone, content);

    const sms = await SMS.create({
      customer: cid,
      business: bid,
      content: content,
      type: type,
    });

    return { success: true, info: sms };
  } catch (err) {
    return { success: false, info: err };
  }
};

// SMS - Tested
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

  const businessOwner = await Business.findById(bid).populate(
    "owner",
    "plan name username",
  );

  if (!businessOwner || !businessOwner.owner) {
    return {
      success: false,
      message: "Business or owner not found.",
    };
  }

  const customerCount = await Membership.countDocuments({
    business: bid,
  });

  if (businessOwner.owner.plan === "free" && customerCount >= 100) {
    return {
      success: false,
      message:
        "This business has reached its customer limit. Please contact the owner.",
    };
  }

  // Create membership
  const membership = await Membership.create({
    customer: customer._id,
    business: business._id,
  });

  await sendMsg(
    cid,
    bid,
    `You have been enrolled in the loyalty program of ${business.businessName}`,
    "register",
  );

  return {
    success: true,
    message: "Customer registered successfully.",
  };
};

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

    // Memberships the logged-in user has with any business
    data.userMemberships = await Membership.find({
      customer: req.user._id,
    })
      .populate("business", "businessName pph owner")
      .populate("customer", "name username phone")
      .sort({ createdAt: -1 });

    // Memberships belonging to any business owned by the logged-in user
    data.businessMembers = await Membership.find({
      business: { $in: businessIds },
    })
      .populate("business", "businessName pph owner")
      .populate("customer", "name username phone")
      .sort({ createdAt: -1 });

    data.businessRewards = await Reward.find({
      business: { $in: businessIds },
    }).sort({ createdAt: -1 });

    const membershipsFr = await Membership.find({
      customer: req.user._id,
    });

    const membershipBusinessIds = membershipsFr.map(
      (membership) => membership.business,
    );

    data.membershipRewards = await Reward.find({
      business: { $in: membershipBusinessIds },
    }).sort({ createdAt: -1 });

    data.customerRedeems = await Redeem.find({
      customer: req.user._id,
    }).sort({ createdAt: -1 });

    data.businessRedeems = await Redeem.find({
      business: { $in: businessIds },
    }).sort({ createdAt: -1 });

    data.cashierRedeems = await Redeem.find({
      business: { $in: jobs.map((job) => job.employer._id) },
    })
      .populate("customer", "name username")
      .sort({ createdAt: -1 });

    data.businessMessages = await SMS.find({
      business: { $in: businessIds },
    })
      .populate("customer", "name username phone")
      .populate("business", "businessName")
      .sort({ createdAt: -1 });

    data.thisUser = await User.findById(req.user._id);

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

    const user = await User.findById(owner);
    if (!user) {
      return res.status(400).json({ error: "User does not exist" });
    }

    const businessCount = await Business.countDocuments({
      owner: owner,
    });

    if (businessCount >= 3 && user.plan === "free") {
      return res.status(500).json({
        error: "You've reached the business limit for the current plan.",
      });
    }

    if (name.length < 5) {
      return res
        .status(400)
        .json({ error: "Name must be at least 5 characters" });
    }

    const business = await Business.create({
      owner: owner,
      businessName: name,
    });

    const u = await User.findById(req.user._id);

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

    await sendSms(
      user.phone,
      `You have been assigned as a cashier for ${employer.businessName}.`,
    );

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

// SMS - Tested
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

    let membership = await Membership.findOne({
      customer: customer._id,
      business: employer._id,
    });

    if (!membership) {
      // Register automatically
      const result = await registerCustomer(customer._id, employer._id);
      if (result.success === false) {
        return res.status(500).json({
          error: result.message,
        });
      }
      membership = await Membership.findOne({
        customer: customer._id,
        business: employer._id,
      });
    }

    // Add points
    const pointsGiven = (amount / 100) * employer.pph;

    const purchase = await Purchase.create({
      cashier: req.user._id,
      customer: customer._id,
      employer: employer._id,
      amount: amount,
      pointsGiven: pointsGiven,
      details: details,
    });

    membership = await Membership.findByIdAndUpdate(
      membership._id,
      {
        $inc: {
          pointsEarned: pointsGiven,
          points: pointsGiven,
        },
      },
      { new: true },
    );

    sendMsg(
      customer._id,
      employer._id,
      `Your purchase of ${amount} LKR at ${employer.businessName} was succesful and you've recieved ${pointsGiven} points. Thanks for using Phantom Loyalty.`,
      "purchase",
    );

    return res.status(200).json({
      message: "Purchase successfull",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed to record purchase" });
  }
};

const createReward = async (req, res, next) => {
  try {
    const bid = req.body.bid;
    const name = req.body.name;
    const price = req.body.price;

    const business = await Business.findById(bid);

    if (!business) {
      return res.status(409).json({ error: "Business not found" });
    }

    const reward = await Reward.create({
      business: bid,
      name: name,
      price: price,
    });

    console.log(reward);

    res.status(201).json({
      message: "Reward added successfully",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed to add reward" });
  }
};

const editReward = async (req, res, next) => {
  try {
    const rid = req.body.rid;
    const name = req.body.name;
    const price = req.body.price;

    const reward = await Reward.findByIdAndUpdate(
      rid,
      { name, price },
      { new: true, runValidators: true },
    );

    if (!reward) {
      return res.status(404).json({ error: "Reward not found" });
    }

    res.status(200).json({
      message: "Reward updated successfully",
    });
  } catch (err) {
    next(err);
    return res.status(409).json({ error: "Failed to edit reward" });
  }
};

const deleteReward = async (req, res, next) => {
  try {
    const rid = req.body.rid;

    const reward = await Reward.findByIdAndDelete(rid);

    if (!reward) {
      return res.status(404).json({ error: "Reward not found" });
    }

    res.status(200).json({
      message: "Reward deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

// SMS - Tested
const claimReward = async (req, res, next) => {
  try {
    const rid = req.body.rid;

    const reward = await Reward.findById(rid).populate("business");

    if (!reward) {
      return res.status(404).json({ error: "Reward not found" });
    }

    if (!reward.business) {
      return res.status(404).json({ error: "Business not found" });
    }

    const membership = await Membership.findOne({
      customer: req.user._id,
      business: reward.business,
    });

    if (!membership) {
      return res.status(404).json({ error: "Membership not found" });
    }

    membership.points -= reward.price;
    membership.pointsRedeemed += reward.price;

    await membership.save();

    const redeem = await Redeem.create({
      business: reward.business._id,
      customer: req.user._id,
      referenceNumber: generateReference(),
      rewardName: reward.name,
      rewardPrice: reward.price,
    });

    sendMsg(
      req.user._id,
      reward.business._id,
      `Reward claimed successfully, your reference number is ${redeem.referenceNumber}. Go to the nearest branch and recieve your reward.`,
      "redeem",
    );

    res.status(200).json({
      message: `Reward claimed successfully, your reference number is ${redeem.referenceNumber}`,
    });
  } catch (err) {
    next(err);
  }
};

const acceptOrRejectRedeem = async (req, res, next) => {
  try {
    const rid = req.body.rid;
    const command = req.body.command;

    if (command !== "accept" && command !== "reject") {
      return res.status(400).json({ error: "Invalid command" });
    }

    const redeem = await Redeem.findById(rid);

    if (!redeem) {
      return res.status(404).json({ error: "Redeem record not found" });
    }

    if (redeem.status !== "pending") {
      return res.status(409).json({ error: "Redeem already processed" });
    }

    if (command === "reject") {
      const membership = await Membership.findOneAndUpdate(
        {
          customer: redeem.customer,
          business: redeem.business,
        },
        {
          $inc: { points: redeem.rewardPrice },
        },
        { new: true },
      );

      if (!membership) {
        return res.status(404).json({ error: "Membership not found" });
      }
    }

    redeem.status = command === "accept" ? "completed" : "rejected";
    await redeem.save();

    return res.status(200).json({
      message: "Redeem record updated successfully",
    });
  } catch (err) {
    next(err);
  }
};

// SMS - Tested
const optOutCustomer = async (req, res, next) => {
  try {
    const uid = req.body.uid;
    const bid = req.body.bid;

    const membership = await Membership.findOne({
      customer: uid,
      business: bid,
    });

    if (!membership) {
      return res.status(404).json({ error: "Membership not found" });
    }

    const c = await User.findById(uid);
    const b = await Business.findById(bid);

    await Membership.findOneAndDelete({
      customer: uid,
      business: bid,
    });

    await sendMsg(
      uid,
      bid,
      `You've been opted out as a customer for ${b.businessName}.`,
      "opted out",
    );

    return res.status(200).json({
      message: "Customer opted out",
    });
  } catch (err) {
    next(err);
  }
};

// SMS - Tested
const sendCustomSms = async (req, res, next) => {
  try {
    await sendMsg(req.body.cid, req.body.bid, req.body.content);
    return res.status(200).json({
      message: "Message sent",
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getUserData,
  createBusiness,
  renameBusiness,
  updatePointRule,
  createCashier,
  fireCashier,
  newPurchase,
  createReward,
  editReward,
  deleteReward,
  claimReward,
  acceptOrRejectRedeem,
  optOutCustomer,
  sendCustomSms,
};
