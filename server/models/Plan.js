import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number, // days
      required: true,
    },
    description: String,
    features: {
      type: [String],
      default: [],
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    status:{
      type:String,
       default: "active",
    }
  },
  { timestamps: true }
);

export default mongoose.model("Plan", planSchema);

