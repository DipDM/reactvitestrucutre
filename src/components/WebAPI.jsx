import React, { useState } from "react";

function QuestionWithAnswer() {
  const [showAnswer, setShowAnswer] = useState(false);

  const question = "What is the capital of France?";
  const answer = "Paris";

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", width: "300px" }}>
      <h3>{question}</h3>

      {showAnswer ? (
        <p><strong>Answer:</strong> {answer}</p>
      ): null}


      {!showAnswer ? (
        <button onClick={() => setShowAnswer(true)}>
          Show Answer
        </button>
      ):<button onClick={() => setShowAnswer(false)}>
          Show Answer
        </button> }

      
    </div>
  );
}

export default QuestionWithAnswer;
