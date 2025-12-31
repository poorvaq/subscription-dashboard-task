import User from "../models/User.js";
import Subscription from "../models/Subscription.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const getAllSubscriptions = async (req, res) => {
  const subs = await Subscription.find().populate("user plan");
  res.json(subs);
};
