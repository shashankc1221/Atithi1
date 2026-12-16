import api from "./api";

// Get all homestays
export const getAllHomestays = async () => {
  const response = await api.get("/admin/homestays");
  return response.data;
};

// Get pending homestays
export const getPendingHomestays = async () => {
  const response = await api.get("/admin/homestays/pending");
  return response.data;
};

// Verify property
export const verifyHomestay = async (id) => {
  const response = await api.put(
    `/admin/homestays/${id}/verify`
  );

  return response.data;
};

// Reject property
export const rejectHomestay = async (id, reason) => {
  const response = await api.put(
    `/admin/homestays/${id}/reject`,
    { reason }
  );

  return response.data;
};