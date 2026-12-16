export const startOfDay = (date) => {
  const result = new Date(date);

  result.setHours(0, 0, 0, 0);

  return result;
};

export const calculateNights = (
  checkIn,
  checkOut
) => {
  const start = startOfDay(checkIn);
  const end = startOfDay(checkOut);

  const difference =
    end.getTime() - start.getTime();

  return Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );
};