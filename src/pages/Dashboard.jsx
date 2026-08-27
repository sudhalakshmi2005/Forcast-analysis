import KPICard from "../components/KPICard";
import CashChart from "../components/CashChart";
import ShortfallAlert from "../components/ShortfallAlert";
import RiskScore from "../components/RiskScore";
import AIInsightCard from "../components/AIInsightCard";

import {
  formatCompactINR
} from "../utils/formatCurrency";

export default function Dashboard({
  context
}) {

  const {
    summary,
    forecast,
    risk,
    firstShortfall,
    receivables,
    payables
  } = context;

  return (

    <div className="page">

      <div className="kpi-grid">

        <KPICard
          label="Opening Cash"
          value={formatCompactINR(
            context.openingBalance
          )}
          icon="💰"
          helper="Starting balance"
        />

        <KPICard
          label="Expected Inflow"
          value={formatCompactINR(
            summary.totalInflow
          )}
          icon="📥"
          tone="positive"
          helper="Forecast window"
        />

        <KPICard
          label="Expected Outflow"
          value={formatCompactINR(
            summary.totalOutflow
          )}
          icon="📤"
          tone="negative"
          helper="Forecast window"
        />

        <KPICard
          label="Projected Closing"
          value={formatCompactINR(
            summary.projectedClosing
          )}
          icon="🏦"
          tone={
            summary.projectedClosing < 0
              ? "negative"
              : "positive"
          }
          helper="End of forecast"
        />

        <RiskScore
          risk={risk}
        />

      </div>

      <div className="dashboard-grid">

        <CashChart
          data={forecast}
        />

        <AIInsightCard
          context={context}
        />

      </div>

      <ShortfallAlert
        row={firstShortfall}
      />

      <div className="dashboard-bottom">

        <div className="card quick-card">

          <div className="card-heading">

            <div>

              <h2>
                Cash Visibility
              </h2>

              <p>
                How far ahead the
                forecast can see
              </p>

            </div>

          </div>

          <div className="visibility-number">

            14

            <span>
              days
            </span>

          </div>

          <div className="progress">

            <span
              style={{
                width: "70%"
              }}
            />

          </div>

          <p className="muted">

            Extend the forecast window
            when more data becomes
            available.

          </p>

        </div>

        <div className="card quick-card">

          <div className="card-heading">

            <div>

              <h2>
                Largest Transactions
              </h2>

              <p>
                Items to watch closely
              </p>

            </div>

          </div>

          <div className="transaction-row">

            <span>
              Largest receivable
            </span>

            <strong>
              {
                receivables.reduce(
                  (a, b) =>
                    a.amount > b.amount
                      ? a
                      : b
                ).customer
              }
            </strong>

          </div>

          <div className="transaction-row">

            <span>
              Largest payable
            </span>

            <strong>
              {
                payables.reduce(
                  (a, b) =>
                    a.amount > b.amount
                      ? a
                      : b
                ).supplier
              }
            </strong>

          </div>

          <div className="transaction-row">

            <span>
              Lowest cash
            </span>

            <strong>
              {formatCompactINR(
                summary.lowestCash
              )}
            </strong>

          </div>

        </div>

      </div>

    </div>
  );
}