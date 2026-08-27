import {
  formatCompactINR,
  formatDate
} from "../utils/formatCurrency";

export default function CashForecastTable({
  data
}) {

  return (

    <div className="card table-card">

      <div className="card-heading">

        <div>

          <h2>
            Daily Cash Forecast
          </h2>

          <p>
            Opening + inflows − outflows
            = closing cash
          </p>

        </div>

      </div>

      <div className="table-scroll">

        <table>

          <thead>

            <tr>

              <th>Date</th>

              <th>Opening</th>

              <th>Inflow</th>

              <th>Outflow</th>

              <th>Closing</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {data.map(row => (

              <tr key={row.date}>

                <td>
                  {formatDate(row.date)}
                </td>

                <td>
                  {formatCompactINR(
                    row.opening
                  )}
                </td>

                <td className="positive">
                  {row.inflow
                    ? `+${formatCompactINR(
                        row.inflow
                      )}`
                    : "—"}
                </td>

                <td className="negative">
                  {row.outflow
                    ? `-${formatCompactINR(
                        row.outflow
                      )}`
                    : "—"}
                </td>

                <td
                  className={
                    row.closing < 0
                      ? "negative strong"
                      : "strong"
                  }
                >
                  {formatCompactINR(
                    row.closing
                  )}
                </td>

                <td>

                  <span
                    className={`status ${
                      row.status
                        .toLowerCase()
                        .replace(" ", "-")
                    }`}
                  >
                    {row.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}