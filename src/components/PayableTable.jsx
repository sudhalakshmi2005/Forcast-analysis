import {
  formatCompactINR,
  formatDate
} from "../utils/formatCurrency";

export default function PayableTable({
  data
}) {

  return (

    <div className="card table-card">

      <div className="card-heading">

        <div>

          <h2>
            Payables
          </h2>

          <p>
            Upcoming supplier payments
          </p>

        </div>

      </div>

      <div className="table-scroll">

        <table>

          <thead>

            <tr>
              <th>Supplier</th>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {data.map(item => (

              <tr key={item.id}>

                <td className="strong">
                  {item.supplier}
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

                  <span className="status due">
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