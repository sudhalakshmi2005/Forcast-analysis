/*
  AI SERVICE

  Current version:
  ----------------
  Demo AI / decision-support logic.

  Production version:
  -------------------
  React
      ↓
  Flask Backend
      ↓
  Gemini / OpenAI
      ↓
  React

  NEVER put a secret AI API key directly inside React.
*/

export const generateAIInsight = async ({
  risk,
  summary,
  firstShortfall,
  largestReceivable,
  largestPayable,
  scenario
}) => {

  // Simulate AI processing time
  await new Promise(
    resolve => setTimeout(resolve, 700)
  );

  let explanation = "";

  if (risk.level === "High") {

    explanation =
      "The forecast indicates a high liquidity risk. " +
      "The company should take action before the projected cash pressure becomes critical.";

  } else if (risk.level === "Medium") {

    explanation =
      "The forecast indicates moderate liquidity pressure. " +
      "Upcoming collections and supplier payments should be monitored closely.";

  } else {

    explanation =
      "The forecast currently shows a relatively stable cash position. " +
      "Continue monitoring upcoming transactions.";
  }

  let shortfallMessage = "";

  if (firstShortfall) {

    shortfallMessage =
      ` The first projected cash shortfall occurs on ${firstShortfall.date}.`;
  } else {

    shortfallMessage =
      ` The lowest projected cash balance is ₹${summary.lowestCash.toLocaleString("en-IN")}.`;
  }

  let recommendation = "";

  if (
    summary.totalOutflow >
    summary.totalInflow
  ) {

    recommendation =
      "Prioritize high-value customer collections, " +
      "follow up on delayed receivables, and consider " +
      "negotiating payment timing for non-critical supplier payments.";

  } else {

    recommendation =
      "Maintain a sufficient cash buffer and continue monitoring " +
      "large receivables and upcoming supplier payments.";
  }

  let scenarioMessage =
    "No payment-delay scenario is currently active.";

  if (scenario?.paymentDelay) {

    scenarioMessage =
      `${scenario.customerName}'s payment is delayed by ` +
      `${scenario.paymentDelay} days. This may reduce short-term liquidity.`;
  }

  return {

    title: `${risk.level} Treasury Risk`,

    explanation:
      explanation +
      shortfallMessage,

    recommendation,

    scenarioImpact:
      scenarioMessage,

    metrics: [

      `Projected closing: ₹${summary.projectedClosing.toLocaleString("en-IN")}`,

      `Total inflow: ₹${summary.totalInflow.toLocaleString("en-IN")}`,

      `Total outflow: ₹${summary.totalOutflow.toLocaleString("en-IN")}`,

      `Largest receivable: ${largestReceivable?.customer || "N/A"}`,

      `Largest payable: ${largestPayable?.supplier || "N/A"}`
    ]
  };
};


/*
  AI CHAT FUNCTION
*/

export const askTreasuryAI = async (
  question,
  context
) => {

  await new Promise(
    resolve => setTimeout(resolve, 500)
  );

  const q =
    question.toLowerCase();

  if (
    q.includes("shortfall") ||
    q.includes("risk")
  ) {

    if (context.firstShortfall) {

      return `
The current treasury risk is
${context.risk.level}
with a score of ${context.risk.score}/100.

The first projected cash shortfall is
on ${context.firstShortfall.date}.

The treasury team should review upcoming
payments and accelerate important receivables.
`;
    }

    return `
The current treasury risk is
${context.risk.level}
with a score of ${context.risk.score}/100.

No negative cash balance is currently projected.
`;
  }

  if (
    q.includes("inflow") ||
    q.includes("receivable")
  ) {

    return `
Expected inflows during the forecast period are
₹${context.summary.totalInflow.toLocaleString("en-IN")}.

The treasury team should prioritize
high-value and delayed customer collections.
`;
  }

  if (
    q.includes("outflow") ||
    q.includes("payable")
  ) {

    return `
Expected outflows during the forecast period are
₹${context.summary.totalOutflow.toLocaleString("en-IN")}.

Review large supplier payments before
low-cash days.
`;
  }

  return `
Based on the current forecast, projected closing
cash is ₹${context.summary.projectedClosing.toLocaleString("en-IN")}.

The current risk level is ${context.risk.level}.

I recommend monitoring large upcoming payments
and delayed customer collections.
`;
};