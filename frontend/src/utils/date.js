export const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate =
    typeof date?.toDate === "function"
      ? date.toDate()
      : new Date(date);

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatDateTime = (date) => {
  if (!date) return "-";

  const parsedDate =
    typeof date?.toDate === "function"
      ? date.toDate()
      : new Date(date);

  return parsedDate.toLocaleString("en-IN");
};