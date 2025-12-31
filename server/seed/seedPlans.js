import mongoose from "mongoose";
import dotenv from "dotenv";
import Plan from "../models/Plan.js";

dotenv.config();

const plans = [
  {
    name: "Basic",
    price: 9.99,
    duration: 30,
    description: "Perfect for individuals getting started",
    features: [
      "10 Projects",
      "5GB Storage",
      "Email Support",
      "Basic Analytics",
    ],
  },
  {
    name: "Standard",
    price: 29.99,
    duration: 30,
    description: "Great for growing teams",
    isPopular: true,
    features: [
      "50 Projects",
      "50GB Storage",
      "Priority Email Support",
      "Advanced Analytics",
      "API Access",
      "Custom Integrations",
    ],
  },
  {
    name: "Premium",
    price: 79.99,
    duration: 30,
    description: "For large organizations",
    features: [
      "Unlimited Projects",
      "500GB Storage",
      "24/7 Phone & Email Support",
      "Advanced Analytics",
      "API Access",
      "Custom Integrations",
      "Dedicated Account Manager",
      "Custom Solutions",
    ],
  },
];

const seedPlans = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Plan.deleteMany();
    await Plan.insertMany(plans);
    console.log("✅ Plans seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedPlans();
