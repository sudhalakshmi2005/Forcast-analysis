const addDays = (dateString, days) => {
  const date = new Date(`${dateString}T00:00:00`);

  date.setDate(date.getDate() + days);

  return date.toISOString().slice(0, 10);
};

export const buildForecast = ({
  openingBalance,
  receivables,
  payables,
  startDate = "2026-08-27",
  days = 14,
  minCashThreshold = 100000,
  paymentDelay = 0,
  delayedCustomerId = null
}) => {

  const rows = [];

  let previousClosing = openingBalance;

  for (let i = 0; i < days; i++) {

    const date = addDays(startDate, i);

    const inflows = receivables
      .filter((receivable) => {

        let effectiveDate = receivable.dueDate;

        if (delayedCustomerId === receivable.id) {
          effectiveDate = addDays(
            receivable.dueDate,
            paymentDelay
          );
        }

        return effectiveDate === date;
      })
      .reduce(
        (total, receivable) =>
          total + receivable.amount,
        0
      );

    const outflows = payables
      .filter(
        (payable) =>
          payable.dueDate === date
      )
      .reduce(
        (total, payable) =>
          total + payable.amount,
        0
      );

    const closing =
      previousClosing +
      inflows -
      outflows;

    let status = "Safe";

    if (closing < 0) {
      status = "Shortfall";
    } else if (closing < minCashThreshold) {
      status = "At Risk";
    }

    rows.push({
      date,
      opening: previousClosing,
      inflow: inflows,
      outflow: outflows,
      closing,
      status
    });

    previousClosing = closing;
  }

  return rows;
};

export const getForecastSummary = (forecast) => {

  const totalInflow = forecast.reduce(
    (sum, row) => sum + row.inflow,
    0
  );

  const totalOutflow = forecast.reduce(
    (sum, row) => sum + row.outflow,
    0
  );

  const projectedClosing =
    forecast.at(-1)?.closing || 0;

  const shortfallDays =
    forecast.filter(
      row => row.status === "Shortfall"
    ).length;

  const riskDays =
    forecast.filter(
      row => row.status !== "Safe"
    ).length;

  const lowestCash =
    forecast.length
      ? Math.min(
          ...forecast.map(
            row => row.closing
          )
        )
      : 0;

  return {
    totalInflow,
    totalOutflow,
    projectedClosing,
    shortfallDays,
    riskDays,
    lowestCash
  };
};