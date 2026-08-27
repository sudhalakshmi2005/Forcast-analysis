export const getFirstShortfall = (forecast) => {
  return (
    forecast.find(
      row => row.closing < 0
    ) || null
  );
};

export const getLargestOutflow = (forecast) => {

  if (!forecast.length) {
    return {
      outflow: 0
    };
  }

  return forecast.reduce(
    (max, row) =>
      row.outflow > max.outflow
        ? row
        : max,
    forecast[0]
  );
};

export const getLargestInflow = (forecast) => {

  if (!forecast.length) {
    return {
      inflow: 0
    };
  }

  return forecast.reduce(
    (max, row) =>
      row.inflow > max.inflow
        ? row
        : max,
    forecast[0]
  );
};