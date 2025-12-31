import Subscription from "../models/Subscription.js";
import Plan from "../models/Plan.js";

export const subscribePlan = async (req, res) => {
  const { planId } = req.body;

  const existing = await Subscription.findOne({ user: req.user._id });
  if (existing) {
    return res.status(400).json({ message: "Already subscribed to a plan" });
  }

  const plan = await Plan.findById(planId);
  if (!plan) {
    return res.status(404).json({ message: "Plan not found" });
  }

  const start = new Date();
  const end = new Date();
  end.setDate(start.getDate() + plan.duration);

  const subscription = await Subscription.create({
    user: req.user._id,
    plan: planId,
    startDate: start,
    endDate: end,
  });

  res.status(201).json(subscription);
};


export const mySubscription = async (req, res) => {
  const sub = await Subscription.findOne({ user: req.user._id }).populate("plan");
  res.json(sub);
};
