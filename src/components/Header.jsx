import { useLocation } from "react-router-dom";

const titles = {

  "/": [
    "Dashboard",
    "Monitor liquidity and upcoming cash risks"
  ],

  "/forecast": [
    "Cash Forecast",
    "Daily projected cash position"
  ],

  "/receivables": [
    "Receivables",
    "Expected customer collections"
  ],

  "/payables": [
    "Payables",
    "Upcoming supplier payments"
  ],

  "/shortfalls": [
    "Shortfalls",
    "Days where cash may become insufficient"
  ],

  "/scenarios": [
    "What-If Scenarios",
    "Simulate delayed customer payments"
  ],

  "/ai-assistant": [
    "AI Assistant",
    "Ask questions about your treasury forecast"
  ]
};

export default function Header() {

  const location =
    useLocation();

  const [
    title,
    subtitle
  ] =
    titles[
      location.pathname
    ] || titles["/"];

  return (

    <header className="header">

      <div>

        <h1>
          {title}
        </h1>

        <p>
          {subtitle}
        </p>

      </div>

      <div className="header-right">

        <div className="date-chip">
          📅 27 Aug 2026
        </div>

        <div className="avatar">
          TK
        </div>

      </div>

    </header>
  );
}