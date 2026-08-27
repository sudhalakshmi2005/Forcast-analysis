export default function KPICard({
  label,
  value,
  icon,
  tone = "default",
  helper
}) {

  return (

    <div
      className={`kpi-card ${tone}`}
    >

      <div className="kpi-top">

        <span>
          {label}
        </span>

        <span className="kpi-icon">
          {icon}
        </span>

      </div>

      <strong>
        {value}
      </strong>

      {helper && (
        <small>
          {helper}
        </small>
      )}

    </div>
  );
}