export const calculateRiskScore = ({
  forecast,
  receivables,
  payables
}) => {

  const shortfallDays =
    forecast.filter(
      row => row.closing < 0
    ).length;

  const atRiskDays =
    forecast.filter(
      row =>
        row.closing >= 0 &&
        row.closing < 100000
    ).length;

  const totalInflow =
    forecast.reduce(
      (sum, row) => sum + row.inflow,
      0
    );

  const totalOutflow =
    forecast.reduce(
      (sum, row) => sum + row.outflow,
      0
    );

  const largestReceivable =
    Math.max(
      0,
      ...receivables.map(
        item => item.amount
      )
    );

  const largestPayable =
    Math.max(
      0,
      ...payables.map(
        item => item.amount
      )
    );

  let score = 10;

  score += shortfallDays * 25;

  score += atRiskDays * 8;

  if (totalOutflow > totalInflow) {
    score += 15;
  }

  if (largestPayable > largestReceivable) {
    score += 8;
  }

  score = Math.min(score, 100);

  let level = "Low";

  if (score >= 61) {
    level = "High";
  } else if (score >= 31) {
    level = "Medium";
  }

  return {
    score,
    level
  };
};