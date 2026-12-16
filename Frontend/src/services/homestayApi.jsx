import api from "./api";

// Create homestay
export const createHomestay = async (data) => {
  const response = await api.post(
    "/homestays",
    data
  );

  return response.data;
};

// Get host's homestays
export const getMyHomestays = async () => {
  const response = await api.get(
    "/homestays/my"
  );

  return response.data;
};

// Get verified homestays
export const getVerifiedHomestays = async (params = {}) => {
  const response = await api.get(
    "/homestays",
    {
      params,
    }
  );

  return response.data;
};

// Get single homestay
export const getHomestayById = async (id) => {
  const response = await api.get(
    `/homestays/${id}`
  );

  return response.data;
};

// Update
export const updateHomestay = async (id, data) => {
  const response = await api.put(
    `/homestays/${id}`,
    data
  );

  return response.data;
};

// Delete
export const deleteHomestay = async (id) => {
  const response = await api.delete(
    `/homestays/${id}`
  );

  return response.data;
};