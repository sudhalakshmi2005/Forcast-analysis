import ShortfallAlert
  from "../components/ShortfallAlert";

import {
  formatCompactINR,
  formatDate
} from "../utils/formatCurrency";

export default function Shortfalls({
  context
}) {

  const risky =
    context.forecast.filter(
      row => row.status !== "Safe"
    );

  return (

    <div className="page">

      <ShortfallAlert
        row={context.firstShortfall}
      />

      <div className="card table-card">

        <div className="card-heading">

          <div>

            <h2>
              Risky Days
            </h2>

            <p>
              Days below the minimum
              cash threshold or below zero
            </p>

          </div>

        </div>

        {risky.length === 0 ? (

          <div className="empty-state">
            No risky days found.
          </div>

        ) : (

          <div className="table-scroll">

            <table>

              <thead>

                <tr>

                  <th>
                    Date
                  </th>

                  <th>
                    Closing Cash
                  </th>

                  <th>
                    Threshold
                  </th>

                  <th>
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {risky.map(row => (

                  <tr key={row.date}>

                    <td>
                      {formatDate(
                        row.date
                      )}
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
                      ₹1.0 L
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

        )}

      </div>

    </div>
  );
}