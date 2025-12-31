import api from "./axios";

// Get all plans (user)
export const getPlans = () => {
  return api.get("/plans");
};

// Get single plan
export const getPlanById = (planId) => {
  return api.get(`/plans/${planId}`);
};

// Subscribe to a plan
export const subscribePlan = (planId) => {
  return api.post("/subscription/subscribe", { planId });
};

// Get logged-in user's subscription
export const getMySubscription = () => {
  return api.get("/subscription/my");
};
