import CashChart from "../components/CashChart";
import CashForecastTable from "../components/CashForecastTable";

export default function CashForecast({
  context
}) {

  return (

    <div className="page">

      <CashChart
        data={context.forecast}
      />

      <CashForecastTable
        data={context.forecast}
      />

    </div>
  );
}