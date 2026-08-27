import { useState } from "react";

import {
  askTreasuryAI
} from "../services/aiService";

const suggestions = [

  "Why is our cash risk high?",

  "Which receivables should I prioritize?",

  "What are the major upcoming outflows?"

];

export default function AIAssistant({
  context
}) {

  const [
    question,
    setQuestion
  ] = useState("");

  const [
    messages,
    setMessages
  ] = useState([
    {
      role: "ai",
      text:
        "Hello! I can explain your forecast, cash risks, receivables and payables."
    }
  ]);

  const [
    loading,
    setLoading
  ] = useState(false);

  const ask = async (
    customQuestion = question
  ) => {

    if (!customQuestion.trim()) {
      return;
    }

    setMessages(
      messages => [
        ...messages,
        {
          role: "user",
          text: customQuestion
        }
      ]
    );

    setQuestion("");

    setLoading(true);

    const answer =
      await askTreasuryAI(
        customQuestion,
        context
      );

    setMessages(
      messages => [
        ...messages,
        {
          role: "ai",
          text: answer
        }
      ]
    );

    setLoading(false);
  };

  return (

    <div className="assistant-card card">

      <div className="chat-messages">

        {messages.map(
          (message, index) => (

            <div
              key={index}
              className={`message ${message.role}`}
            >
              {message.text}
            </div>

          )
        )}

        {loading && (

          <div className="message ai">
            Analyzing forecast...
          </div>

        )}

      </div>

      <div className="suggestions">

        {suggestions.map(
          suggestion => (

            <button
              key={suggestion}
              onClick={() =>
                ask(suggestion)
              }
            >
              {suggestion}
            </button>

          )
        )}

      </div>

      <div className="chat-input">

        <input
          value={question}
          onChange={
            event =>
              setQuestion(
                event.target.value
              )
          }
          onKeyDown={
            event => {
              if (
                event.key === "Enter"
              ) {
                ask();
              }
            }
          }
          placeholder="Ask about your treasury forecast..."
        />

        <button
          className="primary-btn"
          onClick={() => ask()}
        >
          Ask AI
        </button>

      </div>

    </div>
  );
}