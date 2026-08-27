import {
  useMemo,
  useState
} from "react";

import {
  buildForecast,
  getForecastSummary
} from "../utils/cashCalculations";

import {
  calculateRiskScore
} from "../utils/riskCalculator";

import {
  formatCompactINR,
  formatDate
} from "../utils/formatCurrency";

export default function ScenarioPanel({
  receivables,
  payables,
  openingBalance,
  baseForecast
}) {

  const [
    customerId,
    setCustomerId
  ] = useState(
    receivables[0]?.id || ""
  );

  const [
    delay,
    setDelay
  ] = useState(3);

  const scenario =
    useMemo(() => {

      const customer =
        receivables.find(
          item =>
            item.id ===
            Number(customerId)
        );

      const forecast =
        buildForecast({

          openingBalance,

          receivables,

          payables,

          paymentDelay:
            Number(delay),

          delayedCustomerId:
            Number(customerId)

        });

      const summary =
        getForecastSummary(
          forecast
        );

      const risk =
        calculateRiskScore({
          forecast,
          receivables,
          payables
        });

      const baseSummary =
        getForecastSummary(
          baseForecast
        );

      return {

        customer,

        forecast,

        summary,

        risk,

        baseSummary

      };

    }, [
      customerId,
      delay,
      receivables,
      payables,
      openingBalance,
      baseForecast
    ]);

  const difference =
    scenario.summary.projectedClosing -
    scenario.baseSummary.projectedClosing;

  return (

    <div className="scenario-layout">

      <div className="card scenario-controls">

        <div className="card-heading">

          <div>

            <h2>
              Payment Delay Simulator
            </h2>

            <p>
              Move one customer payment
              into the future.
            </p>

          </div>

        </div>

        <label>
          Customer
        </label>

        <select
          value={customerId}
          onChange={
            event =>
              setCustomerId(
                event.target.value
              )
          }
        >

          {receivables.map(
            item => (

              <option
                key={item.id}
                value={item.id}
              >
                {item.customer} —
                {" "}
                {formatCompactINR(
                  item.amount
                )}
              </option>

            )
          )}

        </select>

        <label>
          Delay:{" "}
          <strong>
            {delay} days
          </strong>
        </label>

        <input
          type="range"
          min="0"
          max="10"
          value={delay}
          onChange={
            event =>
              setDelay(
                event.target.value
              )
          }
        />

        <div className="slider-labels">

          <span>
            0 days
          </span>

          <span>
            10 days
          </span>

        </div>

      </div>

      <div className="card scenario-result">

        <div className="scenario-header">

          <div>

            <span>
              Scenario Result
            </span>

            <h2>
              {scenario.customer?.customer}
              {" "}
              delayed by {delay} days
            </h2>

          </div>

          <span
            className={`status ${
              scenario.risk.level.toLowerCase()
            }`}
          >
            {scenario.risk.level} Risk
          </span>

        </div>

        <div className="comparison-grid">

          <div>

            <span>
              Base Closing
            </span>

            <strong>
              {formatCompactINR(
                scenario
                  .baseSummary
                  .projectedClosing
              )}
            </strong>

          </div>

          <div>

            <span>
              Scenario Closing
            </span>

            <strong>
              {formatCompactINR(
                scenario
                  .summary
                  .projectedClosing
              )}
            </strong>

          </div>

          <div>

            <span>
              Impact
            </span>

            <strong
              className={
                difference < 0
                  ? "negative"
                  : "positive"
              }
            >
              {formatCompactINR(
                difference
              )}
            </strong>

          </div>

          <div>

            <span>
              Shortfall Days
            </span>

            <strong>
              {scenario
                .summary
                .shortfallDays}
            </strong>

          </div>

        </div>

        <h3>
          Scenario Forecast
        </h3>

        <div className="mini-forecast">

          {scenario.forecast.map(
            row => (

              <div
                key={row.date}
                className={
                  row.closing < 0
                    ? "mini-risk"
                    : ""
                }
              >

                <span>
                  {formatDate(
                    row.date
                  )}
                </span>

                <strong>
                  {formatCompactINR(
                    row.closing
                  )}
                </strong>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}