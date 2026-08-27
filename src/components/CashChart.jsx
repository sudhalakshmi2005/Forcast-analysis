import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from "recharts";

import {
  formatCompactINR
} from "../utils/formatCurrency";

export default function CashChart({
  data
}) {

  const chartData =
    data.map(row => ({

      ...row,

      label:
        new Date(
          `${row.date}T00:00:00`
        ).toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short"
          }
        ),

      cash:
        Math.round(
          row.closing / 1000
        )
    }));

  return (

    <div className="chart-card card">

      <div className="card-heading">

        <div>

          <h2>
            Cash Position Forecast
          </h2>

          <p>
            Projected closing cash
            for the next 14 days
          </p>

        </div>

        <span className="legend">
          <i />
          Closing cash
        </span>

      </div>

      <div className="chart-wrap">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: 20,
              left: 5,
              bottom: 5
            }}
          >

            <defs>

              <linearGradient
                id="cashFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopOpacity={0.25}
                />

                <stop
                  offset="100%"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="label"
            />

            <YAxis
              tickFormatter={
                value =>
                  `₹${value}K`
              }
            />

            <Tooltip
              formatter={
                value => [
                  formatCompactINR(
                    value * 1000
                  ),
                  "Closing Cash"
                ]
              }
            />

            <ReferenceLine
              y={0}
              strokeDasharray="5 5"
            />

            <Area
              type="monotone"
              dataKey="cash"
              strokeWidth={2.5}
              fill="url(#cashFill)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}