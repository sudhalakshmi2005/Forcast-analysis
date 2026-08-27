import { useState } from "react";

import {
  generateAIInsight
} from "../services/aiService";

export default function AIInsightCard({
  context
}) {

  const [
    insight,
    setInsight
  ] = useState(null);

  const [
    loading,
    setLoading
  ] = useState(false);

  const analyze = async () => {

    setLoading(true);

    const result =
      await generateAIInsight(
        context
      );

    setInsight(result);

    setLoading(false);
  };

  return (

    <div className="card ai-card">

      <div className="ai-title">

        <div className="ai-badge">
          AI
        </div>

        <div>

          <h2>
            AI Treasury Insight
          </h2>

          <p>
            Decision support based on
            forecast data
          </p>

        </div>

      </div>

      {!insight ? (

        <div className="ai-empty">

          <p>
            Let AI explain the current
            cash risk and suggest
            practical actions.
          </p>

          <button
            className="primary-btn"
            onClick={analyze}
            disabled={loading}
          >
            {loading
              ? "Analyzing..."
              : "✨ Analyze with AI"}
          </button>

        </div>

      ) : (

        <div className="ai-result">

          <div className="ai-risk">
            {insight.title}
          </div>

          <p>
            {insight.explanation}
          </p>

          <div className="recommendation">

            <strong>
              💡 Recommended Action
            </strong>

            <p>
              {insight.recommendation}
            </p>

          </div>

          <div className="scenario-note">

            {insight.scenarioImpact}

          </div>

          <button
            className="secondary-btn"
            onClick={analyze}
          >
            Refresh Analysis
          </button>

        </div>

      )}

    </div>
  );
}