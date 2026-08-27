import ScenarioPanel
  from "../components/ScenarioPanel";

export default function Scenarios({
  context
}) {

  return (

    <div className="page">

      <ScenarioPanel

        receivables={
          context.receivables
        }

        payables={
          context.payables
        }

        openingBalance={
          context.openingBalance
        }

        baseForecast={
          context.forecast
        }

      />

      <div className="info-box">

        <strong>
          How this works:
        </strong>

        {" "}

        The application recalculates
        the cash forecast when a
        customer payment is delayed.

        AI can then explain the
        scenario and recommend actions.

      </div>

    </div>
  );
}