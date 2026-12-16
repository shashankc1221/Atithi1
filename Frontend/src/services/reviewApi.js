import api from "./api.js";

// =====================================================
// CREATE REVIEW
// =====================================================

export const createReview =
  async (reviewData) => {
    const response =
      await api.post(
        "/reviews",
        reviewData
      );

    return response.data;
  };

// =====================================================
// GET HOMESTAY REVIEWS
// =====================================================

export const getHomestayReviews =
  async (
    homestayId
  ) => {
    const response =
      await api.get(
        `/reviews/homestay/${homestayId}`
      );

    return response.data;
  };

// =====================================================
// ADMIN — PENDING
// =====================================================

export const getPendingReviews =
  async () => {
    const response =
      await api.get(
        "/reviews/admin/pending"
      );

    return response.data;
  };

// =====================================================
// ADMIN — APPROVE
// =====================================================

export const approveReview =
  async (
    reviewId
  ) => {
    const response =
      await api.put(
        `/reviews/admin/${reviewId}/approve`
      );

    return response.data;
  };

// =====================================================
// ADMIN — REJECT
// =====================================================

export const rejectReview =
  async (
    reviewId,
    reason
  ) => {
    const response =
      await api.put(
        `/reviews/admin/${reviewId}/reject`,
        {
          reason,
        }
      );

    return response.data;
  };