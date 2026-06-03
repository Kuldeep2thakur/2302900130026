const weights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const getPriorityScore = (
  notification
) => {
  const weight =
    weights[notification.Type] || 0;

  const timestamp =
    new Date(
      notification.Timestamp
    ).getTime();

  return weight * 1000000 + timestamp;
};