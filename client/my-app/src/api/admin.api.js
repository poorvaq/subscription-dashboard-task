import api from "./axios";

// Admin dashboard stats
export const getAdminDashboard = () => {
  return api.get("/admin/dashboard");
};

// Get all users
export const getAllUsers = () => {
  return api.get("/admin/users");
};

// Get all subscriptions
export const getAllSubscriptions = () => {
  return api.get("/admin/subscriptions");
};

// Create a new plan
export const createPlan = (data) => {
  return api.post("/admin/plans", data);
};

// Delete plan
export const deletePlan = (planId) => {
  return api.delete(`/admin/plans/${planId}`);
};
