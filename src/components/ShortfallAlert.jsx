import {
  formatCompactINR,
  formatDate
} from "../utils/formatCurrency";

export default function ShortfallAlert({
  row
}) {

  if (!row) {

    return (

      <div className="alert success-alert">

        <div className="alert-icon">
          ✓
        </div>

        <div>

          <strong>
            No cash shortfall projected
          </strong>

          <p>
            The current forecast stays
            above zero.
          </p>

        </div>

      </div>
    );
  }

  return (

    <div className="alert danger-alert">

      <div className="alert-icon">
        !
      </div>

      <div>

        <strong>
          Cash shortfall detected on{" "}
          {formatDate(row.date)}
        </strong>

        <p>
          Projected closing cash:{" "}
          {formatCompactINR(
            row.closing
          )}
        </p>

      </div>

    </div>
  );
}