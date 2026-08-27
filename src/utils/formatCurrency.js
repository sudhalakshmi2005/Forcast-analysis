export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);
};

export const formatCompactINR = (value) => {
  const number = Number(value || 0);

  if (Math.abs(number) >= 10000000) {
    return `₹${(number / 10000000).toFixed(1)} Cr`;
  }

  if (Math.abs(number) >= 100000) {
    return `₹${(number / 100000).toFixed(1)} L`;
  }

  if (Math.abs(number) >= 1000) {
    return `₹${(number / 1000).toFixed(1)} K`;
  }

  return `₹${number.toFixed(0)}`;
};

export const formatDate = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  );
};