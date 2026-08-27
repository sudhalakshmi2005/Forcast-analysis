import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import {
  useMemo
} from "react";

import Sidebar
  from "./components/Sidebar";

import Header
  from "./components/Header";

import Dashboard
  from "./pages/Dashboard";

import CashForecast
  from "./pages/CashForecast";

import Receivables
  from "./pages/Receivables";

import Payables
  from "./pages/Payables";

import Shortfalls
  from "./pages/Shortfalls";

import Scenarios
  from "./pages/Scenarios";

import AIAssistantPage
  from "./pages/AIAssistantPage";

import {
  receivables,
  openingBalance
} from "./data/receivables";

import {
  payables
} from "./data/payables";

import {
  buildForecast,
  getForecastSummary
} from "./utils/cashCalculations";

import {
  calculateRiskScore
} from "./utils/riskCalculator";

import {
  getFirstShortfall
} from "./utils/forecastUtils";


function AppContent() {

  const context =
    useMemo(() => {

      const forecast =
        buildForecast({

          openingBalance,

          receivables,

          payables,

          startDate:
            "2026-08-27",

          days: 14

        });

      const summary =
        getForecastSummary(
          forecast
        );

      const risk =
        calculateRiskScore({

          forecast,

          receivables,

          payables

        });

      const firstShortfall =
        getFirstShortfall(
          forecast
        );

      return {

        openingBalance,

        receivables,

        payables,

        forecast,

        summary,

        risk,

        firstShortfall,

        largestReceivable:
          receivables.reduce(
            (a, b) =>
              a.amount > b.amount
                ? a
                : b
          ),

        largestPayable:
          payables.reduce(
            (a, b) =>
              a.amount > b.amount
                ? a
                : b
          )

      };

    }, []);


  return (

    <div className="app-shell">

      <Sidebar />

      <main className="main">

        <Header />

        <Routes>

          <Route
            path="/"
            element={
              <Dashboard
                context={context}
              />
            }
          />

          <Route
            path="/forecast"
            element={
              <CashForecast
                context={context}
              />
            }
          />

          <Route
            path="/receivables"
            element={
              <Receivables
                context={context}
              />
            }
          />

          <Route
            path="/payables"
            element={
              <Payables
                context={context}
              />
            }
          />

          <Route
            path="/shortfalls"
            element={
              <Shortfalls
                context={context}
              />
            }
          />

          <Route
            path="/scenarios"
            element={
              <Scenarios
                context={context}
              />
            }
          />

          <Route
            path="/ai-assistant"
            element={
              <AIAssistantPage
                context={context}
              />
            }
          />

        </Routes>

      </main>

    </div>
  );
}


export default function App() {

  return (

    <BrowserRouter>

      <AppContent />

    </BrowserRouter>
  );
}