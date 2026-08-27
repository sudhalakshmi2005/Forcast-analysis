import {
  formatCompactINR,
  formatDate
} from "../utils/formatCurrency";

export default function ReceivableTable({
  data
}) {

  return (

    <div className="card table-card">

      <div className="card-heading">

        <div>

          <h2>
            Receivables
          </h2>

          <p>
            Money expected from customers
          </p>

        </div>

      </div>

      <div className="table-scroll">

        <table>

          <thead>

            <tr>
              <th>Customer</th>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {data.map(item => (

              <tr key={item.id}>

                <td className="strong">
                  {item.customer}
                </td>

                <td>
                  {formatDate(
                    item.dueDate
                  )}
                </td>

                <td>
                  {formatCompactINR(
                    item.amount
                  )}
                </td>

                <td>

                  <span
                    className={`status ${
                      item.status.toLowerCase()
                    }`}
                  >
                    {item.status}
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